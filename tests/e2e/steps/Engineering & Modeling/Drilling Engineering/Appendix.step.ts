import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given('the user opens Drilling Engineering for Appendix', async ({ appendixPage }) => {
  await appendixPage.openDrillingEngineering();
});

Given('the user selects the {string} tab for Appendix', async ({ appendixPage }, name: string) => {
  await appendixPage.selectHoleSection(name);
});

Given('the user expands the Appendix panel', async ({ appendixPage }) => {
  await appendixPage.expandPanel();
});

Then('the user deletes an existing Appendix file', async ({ appendixPage }) => {
  await appendixPage.ensureFile();
  await appendixPage.deleteFile();
});

When('the user uploads a file to Appendix', async ({ appendixPage }) => {
  await appendixPage.upload();
});

Then('the user cancels the Appendix delete action', async ({ appendixPage }) => {
  await appendixPage.cancelDelete();
});

Then('the user confirms the Appendix delete action', async ({ appendixPage }) => {
  await appendixPage.confirmDelete();
});

Then('the user uploads a second file to Appendix', async ({ appendixPage }) => {
  await appendixPage.uploadSecond();
});

When(
  'the user clicks the Rename button for the second Appendix file to rename it to {string}',
  async ({ appendixPage }, newName: string) => {
    await appendixPage.beginRename(newName);
  },
);

Then('the Appendix file is renamed to {string}', async ({ appendixPage }, newName: string) => {
  await appendixPage.verifyRenamed(newName);
});

Then('the user uploads an Appendix file to Schematic', async ({ appendixPage }) => {
  await appendixPage.uploadToSchematic();
});

Then('the user downloads the Appendix file', async ({ appendixPage }) => {
  await appendixPage.downloadFile();
});

When('the user attempts to overwrite the Appendix file', async ({ appendixPage }) => {
  await appendixPage.beginOverwrite();
});

Then('the user cancels the Appendix overwrite action', async ({ appendixPage }) => {
  await appendixPage.cancelOverwrite();
});

Then('the user overwrites the Appendix file', async ({ appendixPage }) => {
  await appendixPage.overwrite();
});
