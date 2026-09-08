import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Baixa — simple form, no business rule beyond eligibility (a
// finalized order containing the product, per
// product-review-typeorm.query.ts's isEligibleToReview). Happy path only.

test.use({ storageState: AUTH_STATE.customer1 });

test.fixme('customer submits a star rating for a product they received', async ({
  page,
}) => {
  const baseline = readBaseline();
  const establishmentA = baseline.establishments.a;

  // Eligibility requires a finalized order containing this product —
  // create one and finalize it before visiting the product page.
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
    data: {
      establishmentPaymentMethodId: establishmentA.activePaymentMethodId,
    },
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
  await adminApi.put(`v1/order/${orderId}/finish`, {});
  await adminApi.dispose();
  await customerApi.dispose();

  // The cookie-consent notice renders fixed bottom-left and intercepts
  // clicks on this page's rating buttons, which sit in that same corner —
  // pre-acknowledge it so it never mounts.
  await page.context().addCookies([
    {
      name: 'cookie_consent',
      value: 'acknowledged',
      url: 'http://localhost:3000',
    },
  ]);

  await page.goto(
    `/br/${establishmentA.slug}/product/${establishmentA.productId}`,
  );

  await expect(
    page.getByRole('heading', { name: 'Deixe sua avaliação' }),
  ).toBeVisible();

  await page.getByRole('button', { name: '5', exact: true }).click();
  await page.getByRole('button', { name: 'Enviar Avaliação' }).click();

  await expect(page.getByText('Sua avaliação', { exact: true })).toBeVisible();

  const statusApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const myStatus = await (
    await statusApi.get(
      `v1/product-review/product/${establishmentA.productId}/me`,
    )
  ).json();
  expect(myStatus.review.rating).toBe(5);
  await statusApi.dispose();
});
