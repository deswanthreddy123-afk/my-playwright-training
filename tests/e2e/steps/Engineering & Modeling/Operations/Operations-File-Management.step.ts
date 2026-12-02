import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Operations for the {string} section',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).openOperations();
  },
);

Given(
  'the user selects the {string} tab for the {string} Operations section',
  async ({ operationsFilesPage }, tab: string, section: string) => {
    await operationsFilesPage.section(section).selectHoleSection(tab);
  },
);

Given(
  'the user expands the {string} Operations section panel',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).expandPanel();
  },
);

Then(
  'the user deletes an existing file in the {string} Operations section',
  async ({ operationsFilesPage }, section: string) => {
    const panel = operationsFilesPage.section(section);
    await panel.ensureFile();
    await panel.deleteFile();
  },
);

When(
  'the user uploads a file to the {string} Operations section',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).upload();
  },
);

Then(
  'the user cancels the delete action in the {string} Operations section',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).cancelDelete();
  },
);

Then(
  'the user confirms the delete action in the {string} Operations section',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).confirmDelete();
  },
);

Then(
  'the user uploads a second file to the {string} Operations section',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).uploadSecond();
  },
);

Then(
  'the user uploads a file to Schematic from the {string} Operations section',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).uploadToSchematic();
  },
);

Then(
  'the user downloads the file from the {string} Operations section',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).downloadFile();
  },
);

When(
  'the user attempts to overwrite the file in the {string} Operations section',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).beginOverwrite();
  },
);

Then(
  'the user cancels the overwrite action in the {string} Operations section',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).cancelOverwrite();
  },
);

Then(
  'the user overwrites the file in the {string} Operations section',
  async ({ operationsFilesPage }, section: string) => {
    await operationsFilesPage.section(section).overwrite();
  },
);
