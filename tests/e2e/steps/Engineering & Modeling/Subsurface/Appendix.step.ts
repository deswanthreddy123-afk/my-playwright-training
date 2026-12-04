import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given('the user opens Subsurface for Appendix', async ({ subsurfaceAppendixPage }) => {
  await subsurfaceAppendixPage.openSubsurface();
});

Given(
  'the user selects the {string} tab for Subsurface Appendix',
  async ({ subsurfaceAppendixPage }, name: string) => {
    await subsurfaceAppendixPage.selectHoleSection(name);
  },
);

Given('the user expands the Subsurface Appendix panel', async ({ subsurfaceAppendixPage }) => {
  await subsurfaceAppendixPage.expandPanel();
});

Then(
  'the user deletes an existing Subsurface Appendix file',
  async ({ subsurfaceAppendixPage }) => {
    await subsurfaceAppendixPage.ensureFile();
    await subsurfaceAppendixPage.deleteFile();
  },
);

When('the user uploads a file to Subsurface Appendix', async ({ subsurfaceAppendixPage }) => {
  await subsurfaceAppendixPage.upload();
});

Then(
  'the user cancels the Subsurface Appendix delete action',
  async ({ subsurfaceAppendixPage }) => {
    await subsurfaceAppendixPage.cancelDelete();
  },
);

Then(
  'the user confirms the Subsurface Appendix delete action',
  async ({ subsurfaceAppendixPage }) => {
    await subsurfaceAppendixPage.confirmDelete();
  },
);

Then(
  'the user uploads a second file to Subsurface Appendix',
  async ({ subsurfaceAppendixPage }) => {
    await subsurfaceAppendixPage.uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second Subsurface Appendix file to rename it to {string}',
  async ({ subsurfaceAppendixPage }, newName: string) => {
    await subsurfaceAppendixPage.beginRename(newName);
  },
);

Then(
  'the Subsurface Appendix file is renamed to {string}',
  async ({ subsurfaceAppendixPage }, newName: string) => {
    await subsurfaceAppendixPage.verifyRenamed(newName);
  },
);

Then(
  'the user uploads a Subsurface Appendix file to Schematic',
  async ({ subsurfaceAppendixPage }) => {
    await subsurfaceAppendixPage.uploadToSchematic();
  },
);

Then('the user downloads the Subsurface Appendix file', async ({ subsurfaceAppendixPage }) => {
  await subsurfaceAppendixPage.downloadFile();
});

When(
  'the user attempts to overwrite the Subsurface Appendix file',
  async ({ subsurfaceAppendixPage }) => {
    await subsurfaceAppendixPage.beginOverwrite();
  },
);

Then(
  'the user cancels the Subsurface Appendix overwrite action',
  async ({ subsurfaceAppendixPage }) => {
    await subsurfaceAppendixPage.cancelOverwrite();
  },
);

Then('the user overwrites the Subsurface Appendix file', async ({ subsurfaceAppendixPage }) => {
  await subsurfaceAppendixPage.overwrite();
});
