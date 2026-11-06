import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Máxima — see nway/CLAUDE.md's prioritization rule and the E2E plan.
//
// Covers create-order.usecase.ts's full orchestration: establishment
// isEnabled() check, freight quote, payment-method active+ownership
// validation, pricing, and the uow.do block persisting order + order items
// + cart-clear atomically. This is the single largest monetary transaction
// in the app.
//
// Freight is quoted live via cart-delivery-quote.service.ts, which calls
// the real PostalCodeService (an external HTTP API — see .env.test's
// POSTAL_CODE_API_BASE_URL) on every quote, not just at registration. This
// spec's flakiness surface therefore includes that external dependency,
// not just this app's own stack — see e2e/README.md.

test.use({ storageState: AUTH_STATE.customer1 });

test.beforeEach(async () => {
  const baseline = readBaseline();
  const cartApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });

  // Reset to a known cart state: this customer is shared across specs, so
  // clear out anything a previous test left behind before adding exactly
  // what this test needs.
  const existingCart = await (await cartApi.get('v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await cartApi.delete(`v1/customer/cart/items/${item.id}`);
  }

  await cartApi.post('v1/customer/cart/items', {
    data: { productId: baseline.establishments.a.productId, quantity: 2 },
  });

  await cartApi.dispose();
});

test('customer completes checkout with an existing default address', async ({
  page,
}) => {
  const baseline = readBaseline();
  const slug = baseline.establishments.a.slug;

  // The cookie-consent notice renders fixed bottom-left and intercepts
  // clicks on the payment-method list, which sits in that same corner —
  // pre-acknowledge it so it never mounts.
  await page.context().addCookies([
    {
      name: 'cookie_consent',
      value: 'acknowledged',
      url: 'http://localhost:3000',
    },
  ]);

  await page.goto(`/br/${slug}/checkout`);

  // Existing default address ("Casa", seeded by e2e-seed.ts) is shown
  // read-only — no address form, since AddressSection only renders the
  // form when the customer has no default address.
  await expect(page.getByText('Casa', { exact: true })).toBeVisible();

  // SectionCard renders its title as a styled <span>, not a heading
  // element — matches how every other section on this page is asserted.
  await expect(page.getByText('Método de Pagamento')).toBeVisible();

  const missingPaymentMethodMessage = page.getByText(
    'Selecione uma forma de pagamento para continuar.',
  );
  await expect(missingPaymentMethodMessage).toBeVisible();

  await page.getByText('Cartão de Crédito', { exact: true }).click();
  await expect(missingPaymentMethodMessage).toBeHidden();

  const confirmButton = page.getByRole('button', { name: 'Confirmar Pedido' });
  await expect(confirmButton).toBeEnabled();

  // 2× the seeded product (R$25) + the 5km delivery tier (R$5.90) — the
  // customer's address matches the establishment's own, so distance ≈ 0km.
  // Intl.NumberFormat('pt-BR') separates "R$" from the amount with a
  // non-breaking space, not U+0020 — match via \s (covers both) rather
  // than a literal string.
  await expect(page.getByText(/R\$\s*55,90/)).toBeVisible();

  await confirmButton.click();
  await page.waitForURL(/\/order-confirmation\/\d+/);

  const orderNumber = page.url().match(/order-confirmation\/(\d+)/)?.[1];
  expect(orderNumber).toBeTruthy();
  await expect(page.getByText(`#${orderNumber}`)).toBeVisible();

  // Cross-check the charged total against the establishment's own view of
  // the order, not just what the confirmation page renders.
  const adminApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentA,
  });
  const ordersResponse = await adminApi.get(
    `v1/order?page=1&limit=10&search=${orderNumber}`,
  );
  const { items } = await ordersResponse.json();
  const order = items.find((item: { orderNumber: number }) =>
    String(item.orderNumber) === orderNumber,
  );

  expect(order).toBeTruthy();
  expect(order.value).toBe(50);
  expect(order.deliveryValue).toBe(5.9);
  expect(order.finalValue).toBe(55.9);
  expect(order.paymentMethodName).toBe('Cartão de Crédito');

  await adminApi.dispose();

  // Cart is cleared after a successful order.
  const cartApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const cartAfter = await (await cartApi.get('v1/customer/cart')).json();
  expect(cartAfter.items).toHaveLength(0);
  await cartApi.dispose();
});

test('rejects an inactive payment method (API-level — the UI never offers one)', async () => {
  const baseline = readBaseline();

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

  const response = await customerApi.post('v1/customer/orders', {
    data: {
      establishmentPaymentMethodId:
        baseline.establishments.a.inactivePaymentMethodId,
    },
  });

  expect(response.ok()).toBe(false);
  expect(response.status()).toBeGreaterThanOrEqual(400);
  expect(response.status()).toBeLessThan(500);

  await customerApi.dispose();
});
