import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Máxima — computeActivePromotion (compute-active-promotion.ts) is
// called independently in get-cart.usecase.ts (display) and
// create-order.usecase.ts (charge at order time), with no shared source
// of truth between the two call sites.
//
// The original design for this spec tried to watch a promotion expire
// mid-test (create it active, wait, submit checkout after it lapses). That
// turned out to be impractical: the admin product create/update endpoints
// require a real image upload via multipart (CreateProductDto/
// UpdateProductDto both mandate a non-empty `images` array), which rules
// out mutating a promotion via API at a precise moment from a spec.
//
// computeActivePromotion also compares at UTC **day** granularity, not
// exact timestamps (see its own source) — so sub-day "drift" isn't
// actually part of the business rule to begin with. What IS worth testing
// is that both call sites agree, independently, for a promotion that is
// currently active and one that has already lapsed — exactly what a
// static, seed-time-fixed fixture can prove without any runtime timing
// control. e2e-seed.ts seeds both: `promoActiveProductId` (20% off,
// active for a wide date range) and `promoExpiredProductId` (same
// discount, but its window ended in the past).

test.use({ storageState: AUTH_STATE.customer1 });

async function resetCartWith(productId: string) {
  const api = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const existingCart = await (await api.get('/v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await api.delete(`/v1/customer/cart/items/${item.id}`);
  }
  await api.post('/v1/customer/cart/items', { data: { productId, quantity: 1 } });
  return api;
}

test('an active promotion discounts both the cart display and the order charge', async () => {
  const baseline = readBaseline();
  const api = await resetCartWith(baseline.establishments.a.promoActiveProductId!);

  const cart = await (await api.get('/v1/customer/cart')).json();
  expect(cart.items[0].unitPrice).toBe(80);
  expect(cart.items[0].discountPercent).toBe(20);

  const orderResponse = await api.post('/v1/customer/orders', {
    data: {
      establishmentPaymentMethodId: baseline.establishments.a.activePaymentMethodId,
    },
  });
  expect(orderResponse.ok()).toBe(true);
  const { orderNumber } = await orderResponse.json();

  const adminApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentA,
  });
  const { items } = await (
    await adminApi.get(`/v1/order?page=1&limit=10&search=${orderNumber}`)
  ).json();
  const order = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  );

  expect(order.value).toBe(80);

  await api.dispose();
  await adminApi.dispose();
});

test('a lapsed promotion is ignored at both the cart display and the order charge', async () => {
  const baseline = readBaseline();
  const api = await resetCartWith(baseline.establishments.a.promoExpiredProductId!);

  const cart = await (await api.get('/v1/customer/cart')).json();
  expect(cart.items[0].unitPrice).toBe(100);
  expect(cart.items[0].discountPercent).toBeNull();

  const orderResponse = await api.post('/v1/customer/orders', {
    data: {
      establishmentPaymentMethodId: baseline.establishments.a.activePaymentMethodId,
    },
  });
  expect(orderResponse.ok()).toBe(true);
  const { orderNumber } = await orderResponse.json();

  const adminApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentA,
  });
  const { items } = await (
    await adminApi.get(`/v1/order?page=1&limit=10&search=${orderNumber}`)
  ).json();
  const order = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  );

  expect(order.value).toBe(100);

  await api.dispose();
  await adminApi.dispose();
});
