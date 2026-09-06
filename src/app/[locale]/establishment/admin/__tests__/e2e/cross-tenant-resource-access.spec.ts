import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Alta (cross-tenant authorization) — the single biggest cross-tenant
// risk surface in the codebase: there is no global tenant-scoping guard,
// isolation is ad hoc per repository call via `findById(id,
// establishmentId)` composite lookups, repeated independently across the
// order, payment-method, delivery-price, and status modules. One missed
// call site anywhere regresses this — hence one table-driven spec
// spanning all four, kept at the `admin/` level rather than duplicated
// per module.

test('establishment B cannot read or mutate establishment A\'s resources', async () => {
  const baseline = readBaseline();

  // Create a fresh order under establishment A so this test has a real,
  // A-owned order id to attack — not shared with other specs.
  const customerApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const existingCart = await (
    await customerApi.get('v1/customer/cart')
  ).json();
  for (const item of existingCart.items ?? []) {
    await customerApi.delete(`v1/customer/cart/items/${item.id}`);
  }
  await customerApi.post('v1/customer/cart/items', {
    data: { productId: baseline.establishments.a.productId, quantity: 1 },
  });
  const orderResponse = await customerApi.post('v1/customer/orders', {
    data: {
      establishmentPaymentMethodId:
        baseline.establishments.a.activePaymentMethodId,
    },
  });
  const { orderNumber } = await orderResponse.json();
  await customerApi.dispose();

  const asA = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentA,
  });
  const { items } = await (
    await asA.get(`v1/order?page=1&limit=10&search=${orderNumber}`)
  ).json();
  const orderId = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  ).id;

  const asB = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentB,
  });

  const attempts = [
    { label: 'order (GET)', run: () => asB.get(`v1/order/${orderId}`) },
    {
      label: 'order (PUT status)',
      run: () =>
        asB.put(`v1/order/${orderId}/status`, {
          data: { statusId: baseline.establishments.b.nonCancellableStatusId },
        }),
    },
    {
      label: 'payment method (PUT)',
      run: () =>
        asB.put(
          `v1/payment-method/${baseline.establishments.a.activePaymentMethodId}`,
          { data: { name: 'Hijacked' } },
        ),
    },
    {
      label: 'delivery price (PUT)',
      run: () =>
        asB.put(
          `v1/delivery-price/${baseline.establishments.a.deliveryPriceId}`,
          { data: { radiusKm: 1, price: 1 } },
        ),
    },
    {
      label: 'status (PUT)',
      run: () =>
        asB.put(`v1/status/${baseline.establishments.a.nonCancellableStatusId}`, {
          data: {
            name: 'Hijacked',
            description: 'Hijacked',
            color: '#000000',
            allowCancellation: true,
          },
        }),
    },
  ];

  for (const attempt of attempts) {
    const response = await attempt.run();
    expect(
      response.ok(),
      `${attempt.label} should be rejected for establishment B`,
    ).toBe(false);
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  }

  // Confirm the resource genuinely wasn't touched, not just that the
  // response looked like an error.
  //
  // `GET /v1/payment-method` (bare, no `/default`) only lists establishment-
  // custom methods (payment_method_id IS NULL server-side) — the seeded
  // "Cartão de Crédito" is catalog-linked, so it never appears there.
  // `GET /v1/payment-method/default` is the right endpoint, but its `name`
  // is the catalog's own (joined from `payment_methods`), not this
  // establishment's row — it would read "Cartão de Crédito" regardless of
  // whether the hijack attempt above landed, so it can't independently
  // confirm the name specifically. `active` *is* sourced from this
  // establishment's own row, so it's the field this check can actually see.
  const paymentMethodsAfter = await (
    await asA.get('v1/payment-method/default')
  ).json();
  const paymentMethodAfter = paymentMethodsAfter.items.find(
    (item: { establishmentPaymentMethodId: string }) =>
      item.establishmentPaymentMethodId ===
      baseline.establishments.a.activePaymentMethodId,
  );
  expect(paymentMethodAfter.active).toBe(true);

  await asA.dispose();
  await asB.dispose();
});
