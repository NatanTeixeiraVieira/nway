import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Alta (cross-tenant authorization) — cancel-order.usecase.ts guards
// that the order belongs to the requesting customer. Lower magnitude than
// the establishment-scoped IDOR checks (customers aren't tenants with data
// to leak across establishments), but still an authorization gate on a
// state-changing action.

test('a customer cannot cancel another customer\'s order', async () => {
  const baseline = readBaseline();

  const customer1Api = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const existingCart = await (
    await customer1Api.get('v1/customer/cart')
  ).json();
  for (const item of existingCart.items ?? []) {
    await customer1Api.delete(`v1/customer/cart/items/${item.id}`);
  }
  await customer1Api.post('v1/customer/cart/items', {
    data: { productId: baseline.establishments.a.productId, quantity: 1 },
  });
  const orderResponse = await customer1Api.post('v1/customer/orders', {
    data: {
      establishmentPaymentMethodId:
        baseline.establishments.a.activePaymentMethodId,
    },
  });
  const { orderNumber } = await orderResponse.json();

  const { items } = await (
    await customer1Api.get('v1/customer/orders?page=1&limit=20&isFinal=false')
  ).json();
  const orderId = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  ).id;

  const customer2Api = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer2,
  });

  const cancelResponse = await customer2Api.put(
    `v1/customer/orders/${orderId}/cancel`,
    { data: { reason: 'attempted cross-customer cancellation' } },
  );

  expect(cancelResponse.ok()).toBe(false);
  expect(cancelResponse.status()).toBeGreaterThanOrEqual(400);
  expect(cancelResponse.status()).toBeLessThan(500);

  // Order untouched — still cancellable by its real owner.
  const { items: itemsAfter } = await (
    await customer1Api.get('v1/customer/orders?page=1&limit=20&isFinal=false')
  ).json();
  const orderAfter = itemsAfter.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  );
  expect(orderAfter.canceledAt ?? null).toBeNull();

  await customer1Api.dispose();
  await customer2Api.dispose();
});
