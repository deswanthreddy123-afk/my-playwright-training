import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Drilling Engineering for Lessons Learned from Offsets',
  async ({ lessonsLearnedPage }) => {
    await lessonsLearnedPage.openDrillingEngineering();
  },
);

Given(
  'the user selects the {string} tab for Lessons Learned from Offsets',
  async ({ lessonsLearnedPage }, name: string) => {
    await lessonsLearnedPage.selectHoleSection(name);
  },
);

Given('the user expands the Lessons Learned from Offsets panel', async ({ lessonsLearnedPage }) => {
  await lessonsLearnedPage.expandPanel();
});

Then(
  'the user deletes an existing Lessons Learned from Offsets file',
  async ({ lessonsLearnedPage }) => {
    await lessonsLearnedPage.ensureFile();
    await lessonsLearnedPage.deleteFile();
  },
);

When('the user uploads a file to Lessons Learned from Offsets', async ({ lessonsLearnedPage }) => {
  await lessonsLearnedPage.upload();
});

Then(
  'the user cancels the Lessons Learned from Offsets delete action',
  async ({ lessonsLearnedPage }) => {
    await lessonsLearnedPage.cancelDelete();
  },
);

Then(
  'the user confirms the Lessons Learned from Offsets delete action',
  async ({ lessonsLearnedPage }) => {
    await lessonsLearnedPage.confirmDelete();
  },
);

Then(
  'the user uploads a second file to Lessons Learned from Offsets',
  async ({ lessonsLearnedPage }) => {
    await lessonsLearnedPage.uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second Lessons Learned from Offsets file to rename it to {string}',
  async ({ lessonsLearnedPage }, newName: string) => {
    await lessonsLearnedPage.beginRename(newName);
  },
);

Then(
  'the Lessons Learned from Offsets file is renamed to {string}',
  async ({ lessonsLearnedPage }, newName: string) => {
    await lessonsLearnedPage.verifyRenamed(newName);
  },
);

Then(
  'the user uploads a Lessons Learned from Offsets file to Schematic',
  async ({ lessonsLearnedPage }) => {
    await lessonsLearnedPage.uploadToSchematic();
  },
);

Then('the user downloads the Lessons Learned from Offsets file', async ({ lessonsLearnedPage }) => {
  await lessonsLearnedPage.downloadFile();
});

When(
  'the user attempts to overwrite the Lessons Learned from Offsets file',
  async ({ lessonsLearnedPage }) => {
    await lessonsLearnedPage.beginOverwrite();
  },
);

Then(
  'the user cancels the Lessons Learned from Offsets overwrite action',
  async ({ lessonsLearnedPage }) => {
    await lessonsLearnedPage.cancelOverwrite();
  },
);

Then(
  'the user overwrites the Lessons Learned from Offsets file',
  async ({ lessonsLearnedPage }) => {
    await lessonsLearnedPage.overwrite();
  },
);
