import { createBdd } from 'playwright-bdd';
import { test } from '../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given('the user opens Well Details for the Meeting Notes section', async ({ meetingNotesPage }) => {
  await meetingNotesPage.openWellDetails();
});

Given('the user expands the Meeting Notes panel', async ({ meetingNotesPage }) => {
  await meetingNotesPage.expandPanel();
});

Given('the user switches the Meeting Notes panel to Import', async ({ meetingNotesPage }) => {
  await meetingNotesPage.switchToImport();
});

Given('the user switches the Meeting Notes panel to Editor', async ({ meetingNotesPage }) => {
  await meetingNotesPage.switchToEditor();
});

When(
  'the user enters {string} in the Meeting Notes editor',
  async ({ meetingNotesPage }, text: string) => {
    await meetingNotesPage.editor.enterText(text);
  },
);

When(
  'the user clicks the empty area to save the Meeting Notes text',
  async ({ meetingNotesPage }) => {
    await meetingNotesPage.editor.saveByClickingEmptyArea();
  },
);

When('the user clicks Translate in the Meeting Notes editor', async ({ meetingNotesPage }) => {
  await meetingNotesPage.editor.clickTranslate();
});

Then(
  'the Meeting Notes editor shows the text translated to English',
  async ({ meetingNotesPage }) => {
    await meetingNotesPage.editor.verifyTranslated();
  },
);

When(
  'the user reopens the Meeting Notes panel from the saved design',
  async ({ meetingNotesPage }) => {
    await meetingNotesPage.reopenPanel();
  },
);

Then('the saved text is shown in the Meeting Notes editor', async ({ meetingNotesPage }) => {
  await meetingNotesPage.editor.verifySavedText();
});

Then(
  'the user deletes an existing file in the Meeting Notes panel',
  async ({ meetingNotesPage }) => {
    await meetingNotesPage.ensureFile();
    await meetingNotesPage.deleteFile();
  },
);

When('the user uploads a file to the Meeting Notes panel', async ({ meetingNotesPage }) => {
  await meetingNotesPage.upload();
});

Then(
  'the user cancels the delete action in the Meeting Notes panel',
  async ({ meetingNotesPage }) => {
    await meetingNotesPage.cancelDelete();
  },
);

Then(
  'the user confirms the delete action in the Meeting Notes panel',
  async ({ meetingNotesPage }) => {
    await meetingNotesPage.confirmDelete();
  },
);

Then('the user uploads a second file to the Meeting Notes panel', async ({ meetingNotesPage }) => {
  await meetingNotesPage.uploadSecond();
});

Then(
  'the user uploads a file to Schematic from the Meeting Notes panel',
  async ({ meetingNotesPage }) => {
    await meetingNotesPage.uploadToSchematic();
  },
);

Then('the user downloads the file from the Meeting Notes panel', async ({ meetingNotesPage }) => {
  await meetingNotesPage.downloadFile();
});

When(
  'the user attempts to overwrite the file in the Meeting Notes panel',
  async ({ meetingNotesPage }) => {
    await meetingNotesPage.beginOverwrite();
  },
);

Then(
  'the user cancels the overwrite action in the Meeting Notes panel',
  async ({ meetingNotesPage }) => {
    await meetingNotesPage.cancelOverwrite();
  },
);

Then('the user overwrites the file in the Meeting Notes panel', async ({ meetingNotesPage }) => {
  await meetingNotesPage.overwrite();
});

When(
  'the user clicks the Rename button for the second file in the Meeting Notes panel to rename it to {string}',
  async ({ meetingNotesPage }, newName: string) => {
    await meetingNotesPage.beginRename(newName);
  },
);

Then(
  'the Meeting Notes panel shows the file renamed to {string}',
  async ({ meetingNotesPage }, name: string) => {
    await meetingNotesPage.verifyRenamed(name);
  },
);
