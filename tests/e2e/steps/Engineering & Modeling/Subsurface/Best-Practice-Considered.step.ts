import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Subsurface for Best Practice Considered',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.openSubsurface();
  },
);

Given(
  'the user selects the {string} tab for Subsurface Best Practice Considered',
  async ({ subsurfaceBestPracticePage }, name: string) => {
    await subsurfaceBestPracticePage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Subsurface Best Practice Considered panel',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.expandPanel();
  },
);

Then(
  'the user deletes an existing Subsurface Best Practice Considered file',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.ensureFile();
    await subsurfaceBestPracticePage.deleteFile();
  },
);

When(
  'the user uploads a file to Subsurface Best Practice Considered',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.upload();
  },
);

Then(
  'the user cancels the Subsurface Best Practice Considered delete action',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.cancelDelete();
  },
);

Then(
  'the user confirms the Subsurface Best Practice Considered delete action',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.confirmDelete();
  },
);

Then(
  'the user uploads a second file to Subsurface Best Practice Considered',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second Subsurface Best Practice Considered file to rename it to {string}',
  async ({ subsurfaceBestPracticePage }, newName: string) => {
    await subsurfaceBestPracticePage.beginRename(newName);
  },
);

Then(
  'the Subsurface Best Practice Considered file is renamed to {string}',
  async ({ subsurfaceBestPracticePage }, newName: string) => {
    await subsurfaceBestPracticePage.verifyRenamed(newName);
  },
);

Then(
  'the user uploads a Subsurface Best Practice Considered file to Schematic',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.uploadToSchematic();
  },
);

Then(
  'the user downloads the Subsurface Best Practice Considered file',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.downloadFile();
  },
);

When(
  'the user attempts to overwrite the Subsurface Best Practice Considered file',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.beginOverwrite();
  },
);

Then(
  'the user cancels the Subsurface Best Practice Considered overwrite action',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.cancelOverwrite();
  },
);

Then(
  'the user overwrites the Subsurface Best Practice Considered file',
  async ({ subsurfaceBestPracticePage }) => {
    await subsurfaceBestPracticePage.overwrite();
  },
);
