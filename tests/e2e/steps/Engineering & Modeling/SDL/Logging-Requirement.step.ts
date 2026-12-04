import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);
const SECTION = 'Logging Requirement';

Given('the user opens SDL for the "Logging Requirement" section', async ({ sdlFilesPage }) => {
  await sdlFilesPage.section(SECTION).openSdl();
});

Given('the user expands the "Logging Requirement" SDL section panel', async ({ sdlFilesPage }) => {
  await sdlFilesPage.section(SECTION).expandPanel();
});

Then(
  'the user deletes an existing file in the "Logging Requirement" SDL section',
  async ({ sdlFilesPage }) => {
    const panel = sdlFilesPage.section(SECTION);
    await panel.ensureFile();
    await panel.deleteFile();
  },
);

When(
  'the user uploads a file to the "Logging Requirement" SDL section',
  async ({ sdlFilesPage }) => {
    await sdlFilesPage.section(SECTION).upload();
  },
);

Then(
  'the user cancels the delete action in the "Logging Requirement" SDL section',
  async ({ sdlFilesPage }) => {
    await sdlFilesPage.section(SECTION).cancelDelete();
  },
);

Then(
  'the user confirms the delete action in the "Logging Requirement" SDL section',
  async ({ sdlFilesPage }) => {
    await sdlFilesPage.section(SECTION).confirmDelete();
  },
);

Then(
  'the user uploads a second file to the "Logging Requirement" SDL section',
  async ({ sdlFilesPage }) => {
    await sdlFilesPage.section(SECTION).uploadSecond();
  },
);

Then(
  'the user uploads a file to Schematic from the "Logging Requirement" SDL section',
  async ({ sdlFilesPage }) => {
    await sdlFilesPage.section(SECTION).uploadToSchematic();
  },
);

Then(
  'the user downloads the file from the "Logging Requirement" SDL section',
  async ({ sdlFilesPage }) => {
    await sdlFilesPage.section(SECTION).downloadFile();
  },
);

When(
  'the user attempts to overwrite the file in the "Logging Requirement" SDL section',
  async ({ sdlFilesPage }) => {
    await sdlFilesPage.section(SECTION).beginOverwrite();
  },
);

Then(
  'the user cancels the overwrite action in the "Logging Requirement" SDL section',
  async ({ sdlFilesPage }) => {
    await sdlFilesPage.section(SECTION).cancelOverwrite();
  },
);

Then(
  'the user overwrites the file in the "Logging Requirement" SDL section',
  async ({ sdlFilesPage }) => {
    await sdlFilesPage.section(SECTION).overwrite();
  },
);

When(
  'the user clicks the Rename button for the second file in the "Logging Requirement" SDL section to rename it to {string}',
  async ({ sdlFilesPage }, newName: string) => {
    await sdlFilesPage.section(SECTION).beginRename(newName);
  },
);

Then(
  'the "Logging Requirement" SDL section shows the file renamed to {string}',
  async ({ sdlFilesPage }, name: string) => {
    await sdlFilesPage.section(SECTION).verifyRenamed(name);
  },
);
