import { test, expect } from '@playwright/test';
import { AUTH_STATE } from '@e2e/fixtures/baseline';

// Tier: Baixa — plain create/remove round-trip, no business rule. Distinct
// from the checkout-coupled address flow (checkout-order-creation.spec.ts),
// which exercises an address entered inline during checkout, not this
// standalone settings management screen.

test.use({ storageState: AUTH_STATE.customer1 });

test('customer creates and then removes an address', async ({ page }) => {
  const addressName = `E2E Address ${Date.now()}`;

  await page.goto('/br/customer/settings');
  await page.getByRole('tab', { name: 'Configurações' }).click();

  await page.getByRole('button', { name: 'Novo Endereço' }).click();
  await page.getByLabel('Nome do Endereço').fill(addressName);

  const postalCodeInput = page.getByLabel('CEP');
  await postalCodeInput.fill('01310100');
  await postalCodeInput.blur();

  // Postal-code lookup autofills street/neighborhood/city/state via a
  // live external API (same dependency noted in
  // checkout-order-creation.spec.ts) — wait for it rather than assuming
  // it's instant.
  await expect(page.getByLabel('Rua')).not.toHaveValue('');

  await page.getByRole('button', { name: 'Salvar Endereço' }).click();

  await expect(page.getByText(addressName, { exact: true })).toBeVisible();

  // The address row itself (not an ancestor like the whole card, nor a
  // descendant that excludes the action buttons, which are a sibling of
  // the text block) — scoped by its actual row className, not just text.
  const addressRow = page.locator('div.rounded-lg.border.p-4', {
    hasText: addressName,
  });
  await addressRow.getByRole('button').last().click();
  await page.getByRole('button', { name: 'Deletar' }).click();

  // Scoped to the list row, not a bare page-wide text search: the same
  // name can also appear in a default-address selector elsewhere on the
  // page, which this deletion doesn't touch.
  await expect(addressRow).not.toBeVisible();
});
