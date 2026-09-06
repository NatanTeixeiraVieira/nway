import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Alta (multi-table transaction / business-rule gate) —
// cancel-order.usecase.ts's single-table update inside uow.do, gated by
// `status.allowCancellation` and "not already canceled." The
// authorization angle (can a customer cancel someone else's order) is
// covered separately by cross-customer-order-cancellation.spec.ts; this
// spec is specifically the business-rule gate.

async function createOrderAgainstA(customerApi: import('@playwright/test').APIRequestContext) {
  const baseline = readBaseline();
  const establishmentA = baseline.establishments.a;

  const existingCart = await (await customerApi.get('v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await customerApi.delete(`v1/customer/cart/items/${item.id}`);
  }
  await customerApi.post('v1/customer/cart/items', {
    data: { productId: establishmentA.productId, quantity: 1 },
  });
  const response = await customerApi.post('v1/customer/orders', {
    data: { establishmentPaymentMethodId: establishmentA.activePaymentMethodId },
  });
  const { orderNumber } = await response.json();
  return orderNumber as number;
}

async function findOrderId(
  customerApi: import('@playwright/test').APIRequestContext,
  orderNumber: number,
) {
  const { items } = await (
    await customerApi.get('v1/customer/orders?page=1&limit=20&isFinal=false')
  ).json();
  return items.find((item: { orderNumber: number }) => item.orderNumber === orderNumber)
    .id;
}

test('a cancellable order can be canceled, and a second cancel attempt is rejected', async () => {
  const customerApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });

  const orderNumber = await createOrderAgainstA(customerApi);
  const orderId = await findOrderId(customerApi, orderNumber);

  const cancelResponse = await customerApi.put(
    `v1/customer/orders/${orderId}/cancel`,
    { data: { reason: 'changed my mind' } },
  );
  expect(cancelResponse.ok()).toBe(true);

  // A canceled order is final (see FindOrdersQueryDto's isFinal doc: it
  // covers both delivered and canceled), so it no longer shows up under
  // isFinal=false.
  const { items } = await (
    await customerApi.get('v1/customer/orders?page=1&limit=20&isFinal=true')
  ).json();
  const canceled = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  );
  expect(canceled.canceledAt).not.toBeNull();

  // Second cancel attempt is rejected, not a silent no-op.
  const secondCancel = await customerApi.put(
    `v1/customer/orders/${orderId}/cancel`,
    { data: { reason: 'trying again' } },
  );
  expect(secondCancel.ok()).toBe(false);

  await customerApi.dispose();
});

test('a status with allowCancellation false rejects cancellation', async () => {
  const baseline = readBaseline();
  const establishmentA = baseline.establishments.a;

  const customerApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const orderNumber = await createOrderAgainstA(customerApi);
  const orderId = await findOrderId(customerApi, orderNumber);

  const adminApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentA,
  });
  // nonCancellableStatusId is seeded with allowCancellation: false.
  await adminApi.put(`v1/order/${orderId}/status`, {
    data: { statusId: establishmentA.nonCancellableStatusId },
  });

  const cancelResponse = await customerApi.put(
    `v1/customer/orders/${orderId}/cancel`,
    { data: { reason: 'trying anyway' } },
  );
  expect(cancelResponse.ok()).toBe(false);

  const { items } = await (
    await customerApi.get('v1/customer/orders?page=1&limit=20&isFinal=false')
  ).json();
  const stillActive = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  );
  expect(stillActive.canceledAt).toBeNull();

  await customerApi.dispose();
  await adminApi.dispose();
});
