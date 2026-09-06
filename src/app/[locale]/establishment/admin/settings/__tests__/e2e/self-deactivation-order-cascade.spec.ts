import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Alta (multi-table transaction) — CHARACTERIZATION TEST, not a
// correctness assertion.
//
// deactivate-account.usecase.ts's uow.do only does
// `establishment.deactivate() + paymentService.cancelSubscription` — it
// never calls CancelOrdersBySuspensionService, unlike the platform-initiated
// suspend/deactivate path (see suspension-cascade-cancels-orders.spec.ts),
// which does. This asymmetry may be intentional (self-deactivation isn't
// "for cause" the way a platform suspension is) or may be a gap.
//
// This spec asserts CURRENT behavior only — an active order survives
// self-deactivation — so it will start failing the moment someone "fixes"
// this without an explicit decision either way. Treat a failure here as a
// prompt to ask the team which behavior is actually intended, not as a
// regression to silently patch. See nway/CLAUDE.md's Testing section for
// the pointer to this file.
//
// Uses a dedicated establishment (D) since self-deactivation is
// permanent and can never share an establishment with another spec.

test('an active order survives establishment self-deactivation (current behavior, not necessarily correct)', async () => {
  const baseline = readBaseline();
  const establishmentD = baseline.establishments.d;

  const customerApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const existingCart = await (await customerApi.get('v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await customerApi.delete(`v1/customer/cart/items/${item.id}`);
  }
  await customerApi.post('v1/customer/cart/items', {
    data: { productId: establishmentD.productId, quantity: 1 },
  });
  const orderResponse = await customerApi.post('v1/customer/orders', {
    data: { establishmentPaymentMethodId: establishmentD.activePaymentMethodId },
  });
  const { orderNumber } = await orderResponse.json();

  const establishmentApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentD,
  });
  const deactivateResponse = await establishmentApi.put('v1/establishment/deactivate');
  expect(deactivateResponse.ok()).toBe(true);
  await establishmentApi.dispose();

  const { items } = await (
    await customerApi.get('v1/customer/orders?page=1&limit=20&isFinal=false')
  ).json();
  const order = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  );

  // Current behavior: NOT cancelled. If this starts failing, that's the
  // asymmetry being fixed — confirm it's a deliberate decision before
  // updating this assertion.
  expect(order.canceledAt).toBeNull();

  await customerApi.dispose();
});
