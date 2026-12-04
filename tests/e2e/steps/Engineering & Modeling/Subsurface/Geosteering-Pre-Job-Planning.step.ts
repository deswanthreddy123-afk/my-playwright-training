import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Subsurface for Geosteering Pre-Job Planning',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.openSubsurface();
  },
);

Given(
  'the user selects the {string} tab for Subsurface Geosteering Pre-Job Planning',
  async ({ subsurfaceGeosteeringPage }, name: string) => {
    await subsurfaceGeosteeringPage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Subsurface Geosteering Pre-Job Planning panel',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.expandPanel();
  },
);

Then(
  'the user deletes an existing Subsurface Geosteering Pre-Job Planning file',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.ensureFile();
    await subsurfaceGeosteeringPage.deleteFile();
  },
);

When(
  'the user uploads a file to Subsurface Geosteering Pre-Job Planning',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.upload();
  },
);

Then(
  'the user cancels the Subsurface Geosteering Pre-Job Planning delete action',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.cancelDelete();
  },
);

Then(
  'the user confirms the Subsurface Geosteering Pre-Job Planning delete action',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.confirmDelete();
  },
);

Then(
  'the user uploads a second file to Subsurface Geosteering Pre-Job Planning',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second Subsurface Geosteering Pre-Job Planning file to rename it to {string}',
  async ({ subsurfaceGeosteeringPage }, newName: string) => {
    await subsurfaceGeosteeringPage.beginRename(newName);
  },
);

Then(
  'the Subsurface Geosteering Pre-Job Planning file is renamed to {string}',
  async ({ subsurfaceGeosteeringPage }, newName: string) => {
    await subsurfaceGeosteeringPage.verifyRenamed(newName);
  },
);

Then(
  'the user uploads a Subsurface Geosteering Pre-Job Planning file to Schematic',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.uploadToSchematic();
  },
);

Then(
  'the user downloads the Subsurface Geosteering Pre-Job Planning file',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.downloadFile();
  },
);

When(
  'the user attempts to overwrite the Subsurface Geosteering Pre-Job Planning file',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.beginOverwrite();
  },
);

Then(
  'the user cancels the Subsurface Geosteering Pre-Job Planning overwrite action',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.cancelOverwrite();
  },
);

Then(
  'the user overwrites the Subsurface Geosteering Pre-Job Planning file',
  async ({ subsurfaceGeosteeringPage }) => {
    await subsurfaceGeosteeringPage.overwrite();
  },
);
