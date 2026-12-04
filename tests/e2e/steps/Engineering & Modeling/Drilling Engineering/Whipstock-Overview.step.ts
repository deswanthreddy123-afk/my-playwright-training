import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Drilling Engineering for Whipstock Overview',
  async ({ whipstockOverviewPage }) => {
    await whipstockOverviewPage.openDrillingEngineering();
  },
);

Given(
  'the user selects the {string} tab for Whipstock Overview',
  async ({ whipstockOverviewPage }, name: string) => {
    await whipstockOverviewPage.selectHoleSection(name);
  },
);

Given('the user expands the Whipstock Overview panel', async ({ whipstockOverviewPage }) => {
  await whipstockOverviewPage.expandPanel();
});

Then('the user deletes an existing Whipstock Overview file', async ({ whipstockOverviewPage }) => {
  await whipstockOverviewPage.ensureFile();
  await whipstockOverviewPage.deleteFile();
});

When('the user uploads a file to Whipstock Overview', async ({ whipstockOverviewPage }) => {
  await whipstockOverviewPage.upload();
});

Then('the user cancels the Whipstock Overview delete action', async ({ whipstockOverviewPage }) => {
  await whipstockOverviewPage.cancelDelete();
});

Then(
  'the user confirms the Whipstock Overview delete action',
  async ({ whipstockOverviewPage }) => {
    await whipstockOverviewPage.confirmDelete();
  },
);

Then('the user uploads a second file to Whipstock Overview', async ({ whipstockOverviewPage }) => {
  await whipstockOverviewPage.uploadSecond();
});

When(
  'the user clicks the Rename button for the second Whipstock Overview file to rename it to {string}',
  async ({ whipstockOverviewPage }, newName: string) => {
    await whipstockOverviewPage.beginRename(newName);
  },
);

Then(
  'the Whipstock Overview file is renamed to {string}',
  async ({ whipstockOverviewPage }, newName: string) => {
    await whipstockOverviewPage.verifyRenamed(newName);
  },
);

Then(
  'the user uploads a Whipstock Overview file to Schematic',
  async ({ whipstockOverviewPage }) => {
    await whipstockOverviewPage.uploadToSchematic();
  },
);

Then('the user downloads the Whipstock Overview file', async ({ whipstockOverviewPage }) => {
  await whipstockOverviewPage.downloadFile();
});

When(
  'the user attempts to overwrite the Whipstock Overview file',
  async ({ whipstockOverviewPage }) => {
    await whipstockOverviewPage.beginOverwrite();
  },
);

Then(
  'the user cancels the Whipstock Overview overwrite action',
  async ({ whipstockOverviewPage }) => {
    await whipstockOverviewPage.cancelOverwrite();
  },
);

Then('the user overwrites the Whipstock Overview file', async ({ whipstockOverviewPage }) => {
  await whipstockOverviewPage.overwrite();
});
