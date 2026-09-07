import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Alta (multi-table transaction) — correctness assertion.
//
// This used to be a characterization test: self-deactivation left active
// orders untouched, unlike the platform-initiated suspend/deactivate path,
// which cancels them through CancelOrdersBySuspensionService. That asymmetry
// is now resolved in the other direction — instead of cascading, an
// establishment may not deactivate itself while an order is still in flight
// (deactivate-account.usecase.ts, ESTABLISHMENT_HAS_PENDING_ORDERS). "In
// flight" is the same definition the suspension cascade uses to pick orders:
// not cancelled and not in the final status.
//
// Scope note: the spec stops at "the pending-order rule no longer blocks"
// rather than asserting the deactivation succeeds. e2e-seed.ts leaves
// subscriptionId null and PaymentModule wires the real Stripe client even
// under .env.test, so the happy path ends in a live cancelSubscription call
// that a seeded establishment can never satisfy. Asserting the rule's own two
// branches is what this suite can honestly prove.
//
// Uses a dedicated establishment (D) since self-deactivation is permanent and
// can never share an establishment with another spec.

test('self-deactivation is refused while an order is in flight, and stops being refused once it is settled', async () => {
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
  const { id: orderId } = await orderResponse.json();

  const establishmentApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentD,
  });

  const refused = await establishmentApi.put('v1/establishment/deactivate');
  expect(refused.status()).toBe(409);
  expect((await refused.json()).message).toBe(
    'ESTABLISHMENT_HAS_PENDING_ORDERS',
  );

  // Settle the order and the rule stops firing — what comes after it is the
  // subscription/Stripe step this suite deliberately does not exercise.
  const cancelResponse = await customerApi.put(
    `v1/customer/orders/${orderId}/cancel`,
    { data: { reason: 'Encerrando a conta' } },
  );
  expect(cancelResponse.ok()).toBe(true);

  const afterSettling = await establishmentApi.put('v1/establishment/deactivate');
  expect((await afterSettling.json()).message).not.toBe(
    'ESTABLISHMENT_HAS_PENDING_ORDERS',
  );

  await establishmentApi.dispose();
  await customerApi.dispose();
});
