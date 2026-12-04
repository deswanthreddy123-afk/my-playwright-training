import { createBdd } from 'playwright-bdd';
import { test } from '../../../src/fixtures/bdd-fixtures';
import { enterNewFileName, saveRenamedFile } from '../../../src/pages/rename-file-dialog';

const { When } = createBdd(test);

// The Rename File dialog is the same in every file uploader, so these two steps are shared.
// The step that opens it and the one that checks the result are in each feature's step file.
When(
  'the user changes the file name to {string} in the Rename File dialog',
  async ({ page }, name: string) => {
    await enterNewFileName(page, name);
  },
);

When('the user clicks Save in the Rename File dialog', async ({ page }) => {
  await saveRenamedFile(page);
});
