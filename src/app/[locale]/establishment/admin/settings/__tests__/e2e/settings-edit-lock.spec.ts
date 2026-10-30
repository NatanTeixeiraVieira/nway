import { test, expect, Page } from '@playwright/test';
import { API_BASE_URL, AUTH_STATE } from '@e2e/fixtures/baseline';

// Tier: Baixa — minimal regression guard. Saving settings must give the
// establishment's edit lock back; it used to be re-taken right after the
// save (the form was still dirty), leaving every other collaborator stuck
// in read-only on settings and personalization until the tab was closed.
// Only the description is touched, since other specs rely on A's name/slug.

const saveSettings = async (page: Page) => {
  const saved = page.waitForResponse(
    (response) =>
      response.url().includes('v1/establishment/update-settings') &&
      response.request().method() === 'PUT',
  );
  await page.getByRole('button', { name: 'Salvar Configurações' }).click();
  expect((await saved).ok()).toBe(true);
};

test('saving settings releases the edit lock for other collaborators', async ({
  browser,
}) => {
  const editorContext = await browser.newContext({
    storageState: AUTH_STATE.establishmentA,
  });
  const viewerContext = await browser.newContext({
    storageState: AUTH_STATE.establishmentASecond,
  });

  const editorPage = await editorContext.newPage();
  await editorPage.goto('/br/establishment/admin/settings');

  const description = editorPage.getByLabel('Descrição do Site');
  await expect(description).toBeEnabled();
  const originalDescription = await description.inputValue();

  await description.fill(`${originalDescription} e2e`);
  await saveSettings(editorPage);

  // Give a re-acquire (the bug) time to land before checking it didn't.
  await editorPage.waitForTimeout(2_000);

  const holderResponse = await viewerContext.request.get(
    `${API_BASE_URL}v1/edit-lock/establishment/settings`,
  );
  expect(holderResponse.ok()).toBe(true);
  expect((await holderResponse.json()).holder).toBeNull();

  const viewerPage = await viewerContext.newPage();
  await viewerPage.goto('/br/establishment/admin/settings');
  await expect(viewerPage.getByLabel('Descrição do Site')).toBeEnabled();
  await expect(viewerPage.getByText(/está editando este item/)).toHaveCount(0);
  await viewerContext.close();

  await description.fill(originalDescription);
  await saveSettings(editorPage);
  await editorContext.close();
});
