import { createBdd } from 'playwright-bdd';
import { test } from '../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given('the user opens Planned Operations for Logistics', async ({ logisticsPage }) => {
  await logisticsPage.openPlannedOperations();
});

Given('the user expands the Logistics panel', async ({ logisticsPage }) => {
  await logisticsPage.expandPanel();
});

Given('the user switches the Logistics panel to Import', async ({ logisticsPage }) => {
  await logisticsPage.switchToImport();
});

Given('the user switches the Logistics panel to Editor', async ({ logisticsPage }) => {
  await logisticsPage.switchToEditor();
});

Then('the user deletes all existing files in the Logistics panel', async ({ logisticsPage }) => {
  await logisticsPage.deleteAllFiles();
});

When('the user uploads a file to the Logistics panel', async ({ logisticsPage }) => {
  await logisticsPage.upload();
});

Then('the user cancels deleting a file in the Logistics panel', async ({ logisticsPage }) => {
  await logisticsPage.cancelDelete();
});

Then('the user confirms deleting a file in the Logistics panel', async ({ logisticsPage }) => {
  await logisticsPage.confirmDelete();
});

Then('the user uploads a second file to the Logistics panel', async ({ logisticsPage }) => {
  await logisticsPage.uploadSecond();
});

Then('the user downloads the file from the Logistics panel', async ({ logisticsPage }) => {
  await logisticsPage.downloadFile();
});

When(
  'the user attempts to overwrite the file in the Logistics panel',
  async ({ logisticsPage }) => {
    await logisticsPage.beginOverwrite();
  },
);

Then('the user cancels overwriting the file in the Logistics panel', async ({ logisticsPage }) => {
  await logisticsPage.cancelOverwrite();
});

Then('the user overwrites the file in the Logistics panel', async ({ logisticsPage }) => {
  await logisticsPage.overwrite();
});

When(
  'the user starts renaming the second Logistics file to {string}',
  async ({ logisticsPage }, name: string) => {
    await logisticsPage.beginRename(name);
  },
);

Then('the Logistics file is renamed to {string}', async ({ logisticsPage }, name: string) => {
  await logisticsPage.verifyRenamed(name);
});

When(
  'the user enters {string} in the Logistics editor',
  async ({ logisticsPage }, text: string) => {
    await logisticsPage.editor.enterText(text);
  },
);

When('the user clicks the empty area to save the Logistics text', async ({ logisticsPage }) => {
  await logisticsPage.editor.saveByClickingEmptyArea();
});

When('the user clicks Translate in the Logistics editor', async ({ logisticsPage }) => {
  await logisticsPage.editor.clickTranslate();
});

Then('the Logistics editor shows the text translated to English', async ({ logisticsPage }) => {
  await logisticsPage.editor.verifyTranslated();
});

When('the user reopens the Logistics panel from the saved design', async ({ logisticsPage }) => {
  await logisticsPage.reopenPanel();
});

Then('the saved text is shown in the Logistics editor', async ({ logisticsPage }) => {
  await logisticsPage.editor.verifySavedText();
});
