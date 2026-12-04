import { createBdd } from 'playwright-bdd';
import { test } from '../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Well Details for the Basis of Design section',
  async ({ basisOfDesignPage }) => {
    await basisOfDesignPage.openWellDetails();
  },
);

Given('the user expands the Basis of Design panel', async ({ basisOfDesignPage }) => {
  await basisOfDesignPage.expandPanel();
});

Then(
  'the user deletes an existing file in the Basis of Design panel',
  async ({ basisOfDesignPage }) => {
    await basisOfDesignPage.ensureFile();
    await basisOfDesignPage.deleteFile();
  },
);

When('the user uploads a PDF file to the Basis of Design panel', async ({ basisOfDesignPage }) => {
  await basisOfDesignPage.upload();
});

Then(
  'the user cancels the delete action in the Basis of Design panel',
  async ({ basisOfDesignPage }) => {
    await basisOfDesignPage.cancelDelete();
  },
);

Then(
  'the user confirms the delete action in the Basis of Design panel',
  async ({ basisOfDesignPage }) => {
    await basisOfDesignPage.confirmDelete();
  },
);

Then(
  'the user uploads a second PDF file to the Basis of Design panel',
  async ({ basisOfDesignPage }) => {
    await basisOfDesignPage.uploadSecond();
  },
);

Then(
  'the user uploads a PDF file to Schematic from the Basis of Design panel',
  async ({ basisOfDesignPage }) => {
    await basisOfDesignPage.uploadToSchematic();
  },
);

Then(
  'the user downloads the PDF file from the Basis of Design panel',
  async ({ basisOfDesignPage }) => {
    await basisOfDesignPage.downloadFile();
  },
);

When(
  'the user attempts to overwrite the PDF file in the Basis of Design panel',
  async ({ basisOfDesignPage }) => {
    await basisOfDesignPage.beginOverwrite();
  },
);

Then(
  'the user cancels the overwrite action in the Basis of Design panel',
  async ({ basisOfDesignPage }) => {
    await basisOfDesignPage.cancelOverwrite();
  },
);

Then(
  'the user overwrites the PDF file in the Basis of Design panel',
  async ({ basisOfDesignPage }) => {
    await basisOfDesignPage.overwrite();
  },
);

When(
  'the user clicks the Rename button for the second PDF file in the Basis of Design panel to rename it to {string}',
  async ({ basisOfDesignPage }, newName: string) => {
    await basisOfDesignPage.beginRename(newName);
  },
);

Then(
  'the Basis of Design panel shows the PDF file renamed to {string}',
  async ({ basisOfDesignPage }, name: string) => {
    await basisOfDesignPage.verifyRenamed(name);
  },
);
