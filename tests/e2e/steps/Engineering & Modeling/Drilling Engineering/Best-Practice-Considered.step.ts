import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Drilling Engineering for Best Practice Considered',
  async ({ bestPracticePage }) => {
    await bestPracticePage.openDrillingEngineering();
  },
);

Given(
  'the user selects the {string} tab for Best Practice Considered',
  async ({ bestPracticePage }, name: string) => {
    await bestPracticePage.selectHoleSection(name);
  },
);

Given('the user expands the Best Practice Considered panel', async ({ bestPracticePage }) => {
  await bestPracticePage.expandPanel();
});

Then('the user deletes an existing Best Practice Considered file', async ({ bestPracticePage }) => {
  await bestPracticePage.ensureFile();
  await bestPracticePage.deleteFile();
});

When('the user uploads a file to Best Practice Considered', async ({ bestPracticePage }) => {
  await bestPracticePage.upload();
});

Then(
  'the user cancels the Best Practice Considered delete action',
  async ({ bestPracticePage }) => {
    await bestPracticePage.cancelDelete();
  },
);

Then(
  'the user confirms the Best Practice Considered delete action',
  async ({ bestPracticePage }) => {
    await bestPracticePage.confirmDelete();
  },
);

Then('the user uploads a second file to Best Practice Considered', async ({ bestPracticePage }) => {
  await bestPracticePage.uploadSecond();
});

When(
  'the user clicks the Rename button for the second Best Practice Considered file to rename it to {string}',
  async ({ bestPracticePage }, newName: string) => {
    await bestPracticePage.beginRename(newName);
  },
);

Then(
  'the Best Practice Considered file is renamed to {string}',
  async ({ bestPracticePage }, newName: string) => {
    await bestPracticePage.verifyRenamed(newName);
  },
);

Then(
  'the user uploads a Best Practice Considered file to Schematic',
  async ({ bestPracticePage }) => {
    await bestPracticePage.uploadToSchematic();
  },
);

Then('the user downloads the Best Practice Considered file', async ({ bestPracticePage }) => {
  await bestPracticePage.downloadFile();
});

When(
  'the user attempts to overwrite the Best Practice Considered file',
  async ({ bestPracticePage }) => {
    await bestPracticePage.beginOverwrite();
  },
);

Then(
  'the user cancels the Best Practice Considered overwrite action',
  async ({ bestPracticePage }) => {
    await bestPracticePage.cancelOverwrite();
  },
);

Then('the user overwrites the Best Practice Considered file', async ({ bestPracticePage }) => {
  await bestPracticePage.overwrite();
});
