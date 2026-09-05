import { test, expect, request } from '@playwright/test';
import { AUTH_STATE, API_BASE_URL, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Baixa — read-only. No customer-triggered transitions besides
// cancel (covered in order-cancellation.spec.ts). Confirms an order shows
// under "Pedidos Ativos" with its status badge while active, and moves to
// "Histórico" once finalized.

test.use({ storageState: AUTH_STATE.customer1 });

test('an order appears under active orders, then moves to history once finalized', async ({
  page,
}) => {
  const baseline = readBaseline();
  const establishmentA = baseline.establishments.a;

  const customerApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.customer1,
  });
  const existingCart = await (await customerApi.get('/v1/customer/cart')).json();
  for (const item of existingCart.items ?? []) {
    await customerApi.delete(`/v1/customer/cart/items/${item.id}`);
  }
  await customerApi.post('/v1/customer/cart/items', {
    data: { productId: establishmentA.productId, quantity: 1 },
  });
  const orderResponse = await customerApi.post('/v1/customer/orders', {
    data: { establishmentPaymentMethodId: establishmentA.activePaymentMethodId },
  });
  const { orderNumber } = await orderResponse.json();

  await page.goto('/br/customer/settings');

  await expect(
    page.getByRole('tab', { name: 'Pedidos Ativos' }),
  ).toHaveAttribute('data-state', 'active');
  await expect(page.getByText(`Pedido #${orderNumber}`)).toBeVisible();
  await expect(page.getByText('Pedido Confirmado')).toBeVisible();

  const adminApi = await request.newContext({
    baseURL: API_BASE_URL,
    storageState: AUTH_STATE.establishmentA,
  });
  const { items } = await (
    await adminApi.get(`/v1/order?page=1&limit=10&search=${orderNumber}`)
  ).json();
  const orderId = items.find(
    (item: { orderNumber: number }) => item.orderNumber === orderNumber,
  ).id;
  await adminApi.put(`/v1/order/${orderId}/finish`, {});
  await adminApi.dispose();
  await customerApi.dispose();

  await page.reload();
  await expect(page.getByText(`Pedido #${orderNumber}`)).not.toBeVisible();

  await page.getByRole('tab', { name: 'Histórico' }).click();
  await expect(page.getByText(`Pedido #${orderNumber}`)).toBeVisible();
  await expect(page.getByText('Entregue')).toBeVisible();
});
