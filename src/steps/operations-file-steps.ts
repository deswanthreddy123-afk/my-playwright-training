import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/bdd-fixtures';

// Registers the file-management steps for one Operations section. Each section's step file calls
// this once, so the step phrases contain that section's name and never clash with another's.
export function registerOperationsFileSteps(section: string): void {
  const { Given, When, Then } = createBdd(test);

  Given(`the user opens Operations for the "${section}" section`, async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(section).openOperations();
  });

  Given(
    `the user selects the {string} tab for the "${section}" Operations section`,
    async ({ operationsFilesPage }, tab: string) => {
      await operationsFilesPage.section(section).selectHoleSection(tab);
    },
  );

  Given(`the user expands the "${section}" Operations section panel`, async ({ operationsFilesPage }) => {
    await operationsFilesPage.section(section).expandPanel();
  });

  Then(
    `the user deletes an existing file in the "${section}" Operations section`,
    async ({ operationsFilesPage }) => {
      const panel = operationsFilesPage.section(section);
      await panel.ensureFile();
      await panel.deleteFile();
    },
  );

  When(
    `the user uploads a file to the "${section}" Operations section`,
    async ({ operationsFilesPage }) => {
      await operationsFilesPage.section(section).upload();
    },
  );

  Then(
    `the user cancels the delete action in the "${section}" Operations section`,
    async ({ operationsFilesPage }) => {
      await operationsFilesPage.section(section).cancelDelete();
    },
  );

  Then(
    `the user confirms the delete action in the "${section}" Operations section`,
    async ({ operationsFilesPage }) => {
      await operationsFilesPage.section(section).confirmDelete();
    },
  );

  Then(
    `the user uploads a second file to the "${section}" Operations section`,
    async ({ operationsFilesPage }) => {
      await operationsFilesPage.section(section).uploadSecond();
    },
  );

  Then(
    `the user uploads a file to Schematic from the "${section}" Operations section`,
    async ({ operationsFilesPage }) => {
      await operationsFilesPage.section(section).uploadToSchematic();
    },
  );

  Then(
    `the user downloads the file from the "${section}" Operations section`,
    async ({ operationsFilesPage }) => {
      await operationsFilesPage.section(section).downloadFile();
    },
  );

  When(
    `the user attempts to overwrite the file in the "${section}" Operations section`,
    async ({ operationsFilesPage }) => {
      await operationsFilesPage.section(section).beginOverwrite();
    },
  );

  Then(
    `the user cancels the overwrite action in the "${section}" Operations section`,
    async ({ operationsFilesPage }) => {
      await operationsFilesPage.section(section).cancelOverwrite();
    },
  );

  Then(
    `the user overwrites the file in the "${section}" Operations section`,
    async ({ operationsFilesPage }) => {
      await operationsFilesPage.section(section).overwrite();
    },
  );
}
