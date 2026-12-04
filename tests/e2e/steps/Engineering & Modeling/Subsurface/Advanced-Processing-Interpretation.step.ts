import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Subsurface for Advanced Processing Interpretation',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.openSubsurface();
  },
);

Given(
  'the user selects the {string} tab for Subsurface Advanced Processing Interpretation',
  async ({ subsurfaceAdvancedProcessingPage }, name: string) => {
    await subsurfaceAdvancedProcessingPage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Subsurface Advanced Processing Interpretation panel',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.expandPanel();
  },
);

Then(
  'the user deletes an existing Subsurface Advanced Processing Interpretation file',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.ensureFile();
    await subsurfaceAdvancedProcessingPage.deleteFile();
  },
);

When(
  'the user uploads a file to Subsurface Advanced Processing Interpretation',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.upload();
  },
);

Then(
  'the user cancels the Subsurface Advanced Processing Interpretation delete action',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.cancelDelete();
  },
);

Then(
  'the user confirms the Subsurface Advanced Processing Interpretation delete action',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.confirmDelete();
  },
);

Then(
  'the user uploads a second file to Subsurface Advanced Processing Interpretation',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second Subsurface Advanced Processing Interpretation file to rename it to {string}',
  async ({ subsurfaceAdvancedProcessingPage }, newName: string) => {
    await subsurfaceAdvancedProcessingPage.beginRename(newName);
  },
);

Then(
  'the Subsurface Advanced Processing Interpretation file is renamed to {string}',
  async ({ subsurfaceAdvancedProcessingPage }, newName: string) => {
    await subsurfaceAdvancedProcessingPage.verifyRenamed(newName);
  },
);

Then(
  'the user uploads a Subsurface Advanced Processing Interpretation file to Schematic',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.uploadToSchematic();
  },
);

Then(
  'the user downloads the Subsurface Advanced Processing Interpretation file',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.downloadFile();
  },
);

When(
  'the user attempts to overwrite the Subsurface Advanced Processing Interpretation file',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.beginOverwrite();
  },
);

Then(
  'the user cancels the Subsurface Advanced Processing Interpretation overwrite action',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.cancelOverwrite();
  },
);

Then(
  'the user overwrites the Subsurface Advanced Processing Interpretation file',
  async ({ subsurfaceAdvancedProcessingPage }) => {
    await subsurfaceAdvancedProcessingPage.overwrite();
  },
);
