import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Alta (multi-table transaction) — two distinct, both UI-reachable
// establishment actions: a generic status change (orders-list-content.ts's
// handleChangeStatus, PUT /v1/order/:id/status → change-order-status.usecase.ts)
// and a separate finalize action (order-detail-dialog.tsx's finalize
// button, gated by !isFinal && !canceledAt, PUT /v1/order/:id/finish →
// finalize-order.usecase.ts). Both use uow.do.

test('changing status and finalizing an order both update it, and a final order rejects further transitions', async () => {
  const baseline = readBaseline();
  const establishmentA = baseline.establishments.a;

  const customerApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const existingCart = await (await customerApi.get('v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await customerApi.delete(`v1/customer/cart/items/${item.id}`);
  }
  await customerApi.post('v1/customer/cart/items', {
    data: { productId: establishmentA.productId, quantity: 1 },
  });
  const orderResponse = await customerApi.post('v1/customer/orders', {
    data: { establishmentPaymentMethodId: establishmentA.activePaymentMethodId },
  });
  const { orderNumber } = await orderResponse.json();

  const adminApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentA,
  });
  const { items } = await (
    await adminApi.get(`v1/order?page=1&limit=10&search=${orderNumber}`)
  ).json();
  const orderId = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  ).id;

  // 1. Generic status change to a non-final custom status.
  const changeStatusResponse = await adminApi.put(`v1/order/${orderId}/status`, {
    data: { statusId: establishmentA.nonCancellableStatusId },
  });
  expect(changeStatusResponse.ok()).toBe(true);

  const { items: customerOrders } = await (
    await customerApi.get('v1/customer/orders?page=1&limit=20&isFinal=false')
  ).json();
  const customerView = customerOrders.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  );
  expect(customerView.status.name).toBe('Em preparo');

  // 2. Finalize.
  const finishResponse = await adminApi.put(`v1/order/${orderId}/finish`, {});
  expect(finishResponse.ok()).toBe(true);

  const orderDetail = await (await adminApi.get(`v1/order/${orderId}`)).json();
  expect(orderDetail.status.isFinal).toBe(true);

  // 3. A final order rejects a further status change...
  const changeAfterFinal = await adminApi.put(`v1/order/${orderId}/status`, {
    data: { statusId: establishmentA.finalStatusId },
  });
  expect(changeAfterFinal.ok()).toBe(false);

  // ...and rejects being finalized a second time.
  const finishAgain = await adminApi.put(`v1/order/${orderId}/finish`, {});
  expect(finishAgain.ok()).toBe(false);

  await customerApi.dispose();
  await adminApi.dispose();
});

// Tier: Alta — the final status used to be selectable from the panel's status
// dropdown, and change-order-status only sets statusId, never finishedAt. An
// order that got there this way was permanently stuck: every later /status and
// /finish call is rejected as ORDER_ALREADY_FINISHED, and the UI hides both
// controls once isFinal is true.
test('the final status cannot be reached through the generic status change', async () => {
  const baseline = readBaseline();
  const establishmentA = baseline.establishments.a;

  const customerApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const existingCart = await (await customerApi.get('v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await customerApi.delete(`v1/customer/cart/items/${item.id}`);
  }
  await customerApi.post('v1/customer/cart/items', {
    data: { productId: establishmentA.productId, quantity: 1 },
  });
  const orderResponse = await customerApi.post('v1/customer/orders', {
    data: { establishmentPaymentMethodId: establishmentA.activePaymentMethodId },
  });
  const { orderNumber } = await orderResponse.json();

  const adminApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentA,
  });
  const { items } = await (
    await adminApi.get(`v1/order?page=1&limit=10&search=${orderNumber}`)
  ).json();
  const orderId = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  ).id;

  const rejected = await adminApi.put(`v1/order/${orderId}/status`, {
    data: { statusId: establishmentA.finalStatusId },
  });
  expect(rejected.ok()).toBe(false);

  // The order is untouched and can still be finalized the proper way.
  const stillOpen = await (await adminApi.get(`v1/order/${orderId}`)).json();
  expect(stillOpen.status.isFinal).toBe(false);

  const finishResponse = await adminApi.put(`v1/order/${orderId}/finish`, {});
  expect(finishResponse.ok()).toBe(true);

  await customerApi.dispose();
  await adminApi.dispose();
});

// Tier: Alta — the cancelled-order guard lived only in order-detail-dialog.tsx,
// which hides the controls. The cancellation is the customer's and reaches the
// panel over a socket, so a stale screen was enough to mark a cancelled order
// as delivered.
test('a cancelled order rejects both a status change and being finalized', async () => {
  const baseline = readBaseline();
  const establishmentA = baseline.establishments.a;

  const customerApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const existingCart = await (await customerApi.get('v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await customerApi.delete(`v1/customer/cart/items/${item.id}`);
  }
  await customerApi.post('v1/customer/cart/items', {
    data: { productId: establishmentA.productId, quantity: 1 },
  });
  const orderResponse = await customerApi.post('v1/customer/orders', {
    data: { establishmentPaymentMethodId: establishmentA.activePaymentMethodId },
  });
  const { id: orderId, orderNumber } = await orderResponse.json();

  const cancelResponse = await customerApi.put(
    `v1/customer/orders/${orderId}/cancel`,
    { data: { reason: 'Mudei de ideia' } },
  );
  expect(cancelResponse.ok()).toBe(true);

  const adminApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentA,
  });
  const { items } = await (
    await adminApi.get(`v1/order?page=1&limit=10&search=${orderNumber}`)
  ).json();
  const adminOrderId = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  ).id;

  const changeStatus = await adminApi.put(`v1/order/${adminOrderId}/status`, {
    data: { statusId: establishmentA.nonCancellableStatusId },
  });
  expect(changeStatus.ok()).toBe(false);

  const finish = await adminApi.put(`v1/order/${adminOrderId}/finish`, {});
  expect(finish.ok()).toBe(false);

  const detail = await (await adminApi.get(`v1/order/${adminOrderId}`)).json();
  expect(detail.canceledAt).not.toBeNull();
  expect(detail.status.isFinal).toBe(false);

  await customerApi.dispose();
  await adminApi.dispose();
});
