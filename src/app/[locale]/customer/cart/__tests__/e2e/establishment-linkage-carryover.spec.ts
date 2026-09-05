import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Alta (cross-tenant authorization) — customers are global accounts;
// establishment linkage is only transient via the cart's own resolved
// establishment id. A stale cart could otherwise get priced/validated
// against the wrong establishment's config at order time.
//
// Note: create-order.usecase.ts takes no establishmentId in its request at
// all (CreateOrderRequest is just { establishmentPaymentMethodId,
// newAddress? }) — the establishment is always derived from the cart
// itself, so "place an order for establishment B while the cart still
// belongs to A" has no request shape that could even attempt it via this
// API. The remaining risk is narrower than originally scoped: once the
// cart *has* switched to B (via the replace flow covered in
// cross-establishment-conflict.spec.ts), does checkout actually validate
// against B's own config rather than leftover A state? That's what this
// spec confirms.

test('once the cart replaces to another establishment, checkout validates against that establishment\'s own config', async () => {
  const baseline = readBaseline();
  const api = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });

  const existingCart = await (await api.get('/v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await api.delete(`/v1/customer/cart/items/${item.id}`);
  }
  await api.post('/v1/customer/cart/items', {
    data: { productId: baseline.establishments.a.productId, quantity: 1 },
  });
  await api.post('/v1/customer/cart/items', {
    data: { productId: baseline.establishments.b.productId, quantity: 1, replace: true },
  });

  const cart = await (await api.get('/v1/customer/cart')).json();
  expect(cart.establishment.id).toBe(baseline.establishments.b.id);

  // A's payment method must now be rejected — the cart belongs to B.
  const rejected = await api.post('/v1/customer/orders', {
    data: {
      establishmentPaymentMethodId:
        baseline.establishments.a.activePaymentMethodId,
    },
  });
  expect(rejected.ok()).toBe(false);

  // B's own payment method is accepted.
  const accepted = await api.post('/v1/customer/orders', {
    data: {
      establishmentPaymentMethodId:
        baseline.establishments.b.activePaymentMethodId,
    },
  });
  expect(accepted.ok()).toBe(true);

  await api.dispose();
});
