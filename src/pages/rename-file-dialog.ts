import { expect, Locator, Page } from '@playwright/test';

// The "Rename File" dialog appended to the page body by the file uploaders' pencil button.
// The dialog shows the name without its extension, which the app keeps.
export function renameFileDialog(page: Page): Locator {
  return page.locator('.p-dialog').filter({ hasText: 'Rename File' });
}

export async function enterNewFileName(page: Page, name: string): Promise<void> {
  const input = renameFileDialog(page).getByRole('textbox');
  await input.fill(name);
  await expect(input).toHaveValue(name);
}

export async function saveRenamedFile(page: Page): Promise<void> {
  const dialog = renameFileDialog(page);
  await dialog.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(dialog).toHaveCount(0, { timeout: 30000 });
}
