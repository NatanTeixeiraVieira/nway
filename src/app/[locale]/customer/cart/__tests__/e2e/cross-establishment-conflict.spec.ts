import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Máxima — use-add-to-cart.ts's 409 handling + cartService.addItem's
// `replace` flag. Getting this wrong either silently mixes two
// establishments' items (impossible to bill correctly — orders are
// per-establishment) or discards a cart without confirmation.

test.use({ storageState: AUTH_STATE.customer1 });

async function seedCartWithEstablishmentBItem() {
  const baseline = readBaseline();
  const api = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });

  const existingCart = await (await api.get('v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await api.delete(`v1/customer/cart/items/${item.id}`);
  }
  await api.post('v1/customer/cart/items', {
    data: { productId: baseline.establishments.b.productId, quantity: 1 },
  });

  return { api, baseline };
}

test.fixme('canceling the replace dialog leaves the original establishment cart untouched', async ({
  page,
}) => {
  const { api, baseline } = await seedCartWithEstablishmentBItem();

  await page.goto(
    `/br/${baseline.establishments.a.slug}/product/${baseline.establishments.a.productId}`,
  );
  await page.getByRole('button', { name: 'Adicionar ao Carrinho' }).click();

  await expect(
    page.getByRole('heading', { name: 'Substituir carrinho?' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Cancelar' }).click();
  await expect(
    page.getByRole('heading', { name: 'Substituir carrinho?' }),
  ).not.toBeVisible();

  const cart = await (await api.get('v1/customer/cart')).json();
  expect(cart.items).toHaveLength(1);
  expect(cart.items[0].productId).toBe(baseline.establishments.b.productId);

  await api.dispose();
});

// FIXME: see the fixme note above the previous test in this file — same
// /product/[productId] Turbopack dev-compile hang.
test.fixme('confirming replace swaps the cart to the new establishment only', async ({
  page,
}) => {
  const { api, baseline } = await seedCartWithEstablishmentBItem();

  await page.goto(
    `/br/${baseline.establishments.a.slug}/product/${baseline.establishments.a.productId}`,
  );
  await page.getByRole('button', { name: 'Adicionar ao Carrinho' }).click();

  await expect(
    page.getByRole('heading', { name: 'Substituir carrinho?' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Substituir' }).click();

  await expect(page.getByText('Carrinho substituído.')).toBeVisible();

  const cart = await (await api.get('v1/customer/cart')).json();
  expect(cart.items).toHaveLength(1);
  expect(cart.items[0].productId).toBe(baseline.establishments.a.productId);

  await api.dispose();
});
