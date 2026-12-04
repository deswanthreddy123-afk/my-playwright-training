import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Subsurface for Well Targets Subsurface Summary',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.openSubsurface();
  },
);

Given(
  'the user selects the {string} tab for Subsurface Well Targets Subsurface Summary',
  async ({ subsurfaceWellTargetsPage }, name: string) => {
    await subsurfaceWellTargetsPage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Subsurface Well Targets Subsurface Summary panel',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.expandPanel();
  },
);

Then(
  'the user deletes an existing Subsurface Well Targets Subsurface Summary file',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.ensureFile();
    await subsurfaceWellTargetsPage.deleteFile();
  },
);

When(
  'the user uploads a file to Subsurface Well Targets Subsurface Summary',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.upload();
  },
);

Then(
  'the user cancels the Subsurface Well Targets Subsurface Summary delete action',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.cancelDelete();
  },
);

Then(
  'the user confirms the Subsurface Well Targets Subsurface Summary delete action',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.confirmDelete();
  },
);

Then(
  'the user uploads a second file to Subsurface Well Targets Subsurface Summary',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second Subsurface Well Targets Subsurface Summary file to rename it to {string}',
  async ({ subsurfaceWellTargetsPage }, newName: string) => {
    await subsurfaceWellTargetsPage.beginRename(newName);
  },
);

Then(
  'the Subsurface Well Targets Subsurface Summary file is renamed to {string}',
  async ({ subsurfaceWellTargetsPage }, newName: string) => {
    await subsurfaceWellTargetsPage.verifyRenamed(newName);
  },
);

Then(
  'the user uploads a Subsurface Well Targets Subsurface Summary file to Schematic',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.uploadToSchematic();
  },
);

Then(
  'the user downloads the Subsurface Well Targets Subsurface Summary file',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.downloadFile();
  },
);

When(
  'the user attempts to overwrite the Subsurface Well Targets Subsurface Summary file',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.beginOverwrite();
  },
);

Then(
  'the user cancels the Subsurface Well Targets Subsurface Summary overwrite action',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.cancelOverwrite();
  },
);

Then(
  'the user overwrites the Subsurface Well Targets Subsurface Summary file',
  async ({ subsurfaceWellTargetsPage }) => {
    await subsurfaceWellTargetsPage.overwrite();
  },
);
