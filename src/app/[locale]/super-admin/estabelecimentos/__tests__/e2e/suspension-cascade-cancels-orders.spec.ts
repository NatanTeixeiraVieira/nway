import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Alta (multi-table transaction) — cancel-orders-by-suspension.service.ts
// iterates every active order for the establishment (via
// findActiveByEstablishmentId, which excludes final-status orders), cancels
// each inside its own uow.do, and best-effort emails the customer — a
// try/catch per order so one order's failure doesn't block the rest of the
// batch. Uses a dedicated establishment (C) never touched by other specs,
// since this cascades over its *entire* active-order set.

test('suspending an establishment cancels its active orders but leaves final ones alone', async () => {
  const baseline = readBaseline();
  const establishmentC = baseline.establishments.c;

  const customerApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });

  const createOrderAgainstC = async () => {
    const existingCart = await (
      await customerApi.get('v1/customer/cart')
    ).json();
    for (const item of existingCart.items ?? []) {
      await customerApi.delete(`v1/customer/cart/items/${item.id}`);
    }
    await customerApi.post('v1/customer/cart/items', {
      data: { productId: establishmentC.productId, quantity: 1 },
    });
    const response = await customerApi.post('v1/customer/orders', {
      data: { establishmentPaymentMethodId: establishmentC.activePaymentMethodId },
    });
    const { orderNumber } = await response.json();
    return orderNumber as number;
  };

  const orderNumbers = [
    await createOrderAgainstC(),
    await createOrderAgainstC(),
    await createOrderAgainstC(),
  ];

  const findOrderId = async (orderNumber: number) => {
    const { items } = await (
      await customerApi.get('v1/customer/orders?page=1&limit=20&isFinal=false')
    ).json();
    return items.find((item: { orderNumber: number }) => item.orderNumber === orderNumber)
      .id;
  };

  // Finalize one of the three as establishment C, before suspension — the
  // cascade's own status filter (findActiveByEstablishmentId) should skip
  // it precisely because it's no longer active.
  const establishmentCApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentC,
  });
  const finalizedOrderId = await findOrderId(orderNumbers[0]);
  const finalizeResponse = await establishmentCApi.put(
    `v1/order/${finalizedOrderId}/finish`,
    {},
  );
  expect(finalizeResponse.ok()).toBe(true);
  await establishmentCApi.dispose();

  // Suspend establishment C as super-admin.
  const superAdminApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.superAdmin,
  });
  const suspendResponse = await superAdminApi.post(
    `v1/super-admin/establishments/${establishmentC.id}/suspend`,
    { data: { durationInDays: 7, reason: 'E2E suspension-cascade test' } },
  );
  expect(suspendResponse.ok()).toBe(true);
  await superAdminApi.dispose();

  // All three orders are final by now — one delivered, two canceled by
  // the suspension cascade — so isFinal=true is what finds them (a
  // canceled order is final too, per FindOrdersQueryDto's isFinal doc).
  const { items: ordersAfter } = await (
    await customerApi.get('v1/customer/orders?page=1&limit=20&isFinal=true')
  ).json();

  const finalized = ordersAfter.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumbers[0],
  );
  const stillActive1 = ordersAfter.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumbers[1],
  );
  const stillActive2 = ordersAfter.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumbers[2],
  );

  // The already-final order is untouched by the cascade.
  expect(finalized.canceledAt).toBeNull();
  // The two still-active orders were cancelled by the suspension cascade.
  expect(stillActive1.canceledAt).not.toBeNull();
  expect(stillActive2.canceledAt).not.toBeNull();

  await customerApi.dispose();
});
