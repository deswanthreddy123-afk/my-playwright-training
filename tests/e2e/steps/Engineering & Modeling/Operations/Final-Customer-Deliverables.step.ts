import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);
const SECTION = 'Final Customer Deliverables';

Given(
  'the user opens Operations for the "Final Customer Deliverables" section',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).openOperations();
  },
);

Given(
  'the user selects the {string} tab for the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }, tab: string) => {
    await operationsFilesPage.section(SECTION).selectHoleSection(tab);
  },
);

Given(
  'the user expands the "Final Customer Deliverables" Operations section panel',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).expandPanel();
  },
);

Then(
  'the user deletes an existing file in the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }) => {
    const panel = operationsFilesPage.section(SECTION);
    await panel.ensureFile();
    await panel.deleteFile();
  },
);

When(
  'the user uploads a file to the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).upload();
  },
);

Then(
  'the user cancels the delete action in the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).cancelDelete();
  },
);

Then(
  'the user confirms the delete action in the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).confirmDelete();
  },
);

Then(
  'the user uploads a second file to the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).uploadSecond();
  },
);

Then(
  'the user uploads a file to Schematic from the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).uploadToSchematic();
  },
);

Then(
  'the user downloads the file from the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).downloadFile();
  },
);

When(
  'the user attempts to overwrite the file in the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).beginOverwrite();
  },
);

Then(
  'the user cancels the overwrite action in the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).cancelOverwrite();
  },
);

Then(
  'the user overwrites the file in the "Final Customer Deliverables" Operations section',
  async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(SECTION).overwrite();
  },
);

When(
  'the user clicks the Rename button for the second file in the "Final Customer Deliverables" Operations section to rename it to {string}',
  async ({ operationsFilesPage }, newName: string) => {
    await operationsFilesPage.section(SECTION).beginRename(newName);
  },
);

Then(
  'the "Final Customer Deliverables" Operations section shows the file renamed to {string}',
  async ({ operationsFilesPage }, name: string) => {
    await operationsFilesPage.section(SECTION).verifyRenamed(name);
  },
);
