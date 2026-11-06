import { test, expect } from '@playwright/test';
import { API_BASE_URL, AUTH_STATE, readBaseline } from '@e2e/fixtures/baseline';

// Tier: Máxima — the product PUT replaces the whole product (price,
// promotion, images, custom fields). Without the edit lock, a second
// collaborator saving a stale form silently undoes the first one's price
// or promotion change. The server-side refusal itself is covered by
// nway-api's assert-edit-lock unit tests and the acquisition race by its
// edit-lock-concurrency int-spec; this checks what each collaborator sees.

test('a product being edited by one collaborator is read-only for another until released', async ({
  browser,
}) => {
  const baseline = readBaseline();
  const establishmentA = baseline.establishments.a;
  const productId = establishmentA.productId!;

  const editorContext = await browser.newContext({
    storageState: AUTH_STATE.establishmentA,
  });
  const viewerContext = await browser.newContext({
    storageState: AUTH_STATE.establishmentASecond,
  });

  const productResponse = await editorContext.request.get(
    `${API_BASE_URL}v1/product/${productId}`,
  );
  const { name: productName } = await productResponse.json();
  const editorName = 'E2E Establishment A Admin';

  const editorPage = await editorContext.newPage();
  const viewerPage = await viewerContext.newPage();

  const openEditDialog = async (page: typeof editorPage) => {
    await page.goto('/br/establishment/admin/products');
    const row = page.getByRole('row', { name: new RegExp(productName) });
    await row.getByRole('button').last().click();
    return page.getByRole('dialog');
  };

  // 1. The first collaborator opens the product and holds the edit.
  const editorDialog = await openEditDialog(editorPage);
  await expect(
    editorDialog.getByRole('textbox', { name: 'Nome do Produto' }),
  ).toBeEnabled();

  // 2. The second one sees who is editing, both in the listing...
  await viewerPage.goto('/br/establishment/admin/products');
  await expect(
    viewerPage
      .getByRole('row', { name: new RegExp(productName) })
      .getByText(`Em edição por ${editorName}`),
  ).toBeVisible();

  // ...and when opening it: read-only, no save button.
  const viewerDialog = await openEditDialog(viewerPage);
  await expect(
    viewerDialog.getByText(`${editorName} está editando este item`),
  ).toBeVisible();
  await expect(
    viewerDialog.getByRole('textbox', { name: 'Nome do Produto' }),
  ).toBeDisabled();
  await expect(
    viewerDialog.getByRole('button', { name: /Atualizar/ }),
  ).toHaveCount(0);

  // 3. Once the first one closes the dialog, the second takes over.
  await editorDialog.getByRole('button', { name: 'Cancelar' }).click();
  await viewerDialog.getByRole('button', { name: 'Tentar agora' }).click();

  await expect(
    viewerDialog.getByRole('textbox', { name: 'Nome do Produto' }),
  ).toBeEnabled();
  await expect(
    viewerDialog.getByText(`${editorName} está editando este item`),
  ).toHaveCount(0);
  await expect(
    viewerDialog.getByRole('button', { name: /Atualizar/ }),
  ).toBeVisible();

  await viewerDialog.getByRole('button', { name: 'Cancelar' }).click();
  await editorContext.close();
  await viewerContext.close();
});
