import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Alta (cross-tenant authorization) — create-order.usecase.ts looks
// up the payment method via `paymentMethodRepository.findById(id,
// establishmentId)`, a composite lookup that should return null (→
// NotFoundError) for an id belonging to a different establishment. This
// sits directly on the money path, so it's worth confirming under a real
// HTTP call rather than trusting the composite-key read alone.

test('rejects an order paid with another establishment\'s payment method id', async () => {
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

  const response = await api.post('/v1/customer/orders', {
    data: {
      // Establishment A's cart, but establishment B's payment method id.
      establishmentPaymentMethodId:
        baseline.establishments.b.activePaymentMethodId,
    },
  });

  expect(response.ok()).toBe(false);
  expect(response.status()).toBeGreaterThanOrEqual(400);
  expect(response.status()).toBeLessThan(500);

  await api.dispose();
});
