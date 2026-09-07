import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Máxima — freight directly determines the charged total.
//
// cart-delivery-quote.service.ts computes a live haversine distance (via
// the real PostalCodeService HTTP call — see checkout-order-creation.spec's
// comment on that dependency) to the cheapest delivery-price tier covering
// it. Establishment A's seeded tiers are 5km/10km with nothing beyond, a
// deliberate coverage gap.
//
// Only the covered-vs-uncovered boundary is asserted here (customer 1 is
// ~0km away — within the first tier; customer 2 is ~360km away — beyond
// both tiers). Asserting the exact 5km/10km tier edges would need
// addresses at a live-verified precise distance, which isn't practical to
// pin down without querying the real geocoding API ourselves.

async function resetCartWithProduct(storageState: string, productId: string) {
  const api = await request.newContext({ baseURL: API_BASE_URL, storageState });
  const existingCart = await (await api.get('v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await api.delete(`v1/customer/cart/items/${item.id}`);
  }
  await api.post('v1/customer/cart/items', {
    data: { productId, quantity: 1 },
  });
  return api;
}

test.describe('within range', () => {
  test.use({ storageState: AUTH_STATE.customer1 });

  test('quotes the cheapest covering tier', async () => {
    const baseline = readBaseline();
    const api = await resetCartWithProduct(
      AUTH_STATE.customer1,
      baseline.establishments.a.productId!,
    );

    const quote = await (
      await api.get('v1/customer/cart/delivery-price')
    ).json();

    expect(quote.available).toBe(true);
    expect(quote.price).toBe(5.9);

    await api.dispose();
  });
});

test.describe('beyond every tier', () => {
  test.use({ storageState: AUTH_STATE.customer2 });

  test('reports unavailable and blocks order creation', async ({ page }) => {
    const baseline = readBaseline();
    const api = await resetCartWithProduct(
      AUTH_STATE.customer2,
      baseline.establishments.a.productId!,
    );

    const quote = await (
      await api.get('v1/customer/cart/delivery-price')
    ).json();

    expect(quote.available).toBe(false);
    expect(quote.price).toBeNull();
    await api.dispose();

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

    await page.goto(`/br/${baseline.establishments.a.slug}/checkout`);
    await expect(
      page.getByText('Frete indisponível para este endereço'),
    ).toBeVisible();

    await page.getByText('Cartão de Crédito', { exact: true }).click();

    // The confirm button is now disabled while the quote is unavailable
    // (checkout-content.ts's canConfirm), instead of firing a request the API
    // would reject with DELIVERY_NOT_AVAILABLE_FOR_ADDRESS.
    await expect(
      page.getByRole('button', { name: 'Confirmar Pedido' }),
    ).toBeDisabled();
    await expect(
      page.getByText(
        'Não entregamos no endereço padrão da sua conta. Altere o endereço para continuar.',
      ),
    ).toBeVisible();
    expect(page.url()).not.toContain('/order-confirmation/');

    // The API rejects it regardless of what the UI allows.
    const directApi = await request.newContext({
      baseURL: API_BASE_URL,
      storageState: AUTH_STATE.customer2,
    });
    const rejected = await directApi.post('v1/customer/orders', {
      data: {
        establishmentPaymentMethodId:
          baseline.establishments.a.activePaymentMethodId,
      },
    });
    expect(rejected.ok()).toBe(false);
    expect((await rejected.json()).message).toBe(
      'DELIVERY_NOT_AVAILABLE_FOR_ADDRESS',
    );
    await directApi.dispose();
  });
});
