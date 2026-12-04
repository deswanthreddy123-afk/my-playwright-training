import { createBdd, DataTable } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';
import type { OperatingWindowValues } from '../../../../../src/pages/Engineering & Modeling/Drilling Engineering/optimum-operating-window.page';

const { Given, When, Then } = createBdd(test);

function parseRows(table: DataTable): { name: string; values: OperatingWindowValues }[] {
  return table.hashes().map((row) => ({
    name: row['Operating Window'],
    values: {
      units: row['Units'],
      min: row['Min'],
      max: row['Max'],
      driver: row['Driver'],
    },
  }));
}

Given(
  'the user opens Operations for Optimum Operating Window',
  async ({ operationsOptimumPage }) => {
    await operationsOptimumPage.openOperations();
  },
);

Given(
  'the user selects the {string} tab for Operations Optimum Operating Window',
  async ({ operationsOptimumPage }, name: string) => {
    await operationsOptimumPage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Operations Optimum Operating Window panel',
  async ({ operationsOptimumPage }) => {
    await operationsOptimumPage.expandPanel();
  },
);

When(
  'the user clicks Edit on the {string} Operations operating window',
  async ({ operationsOptimumPage }, name: string) => {
    await operationsOptimumPage.clickEdit(name);
  },
);

When(
  'the user fills the Operations operating window with units {string}, min {string}, max {string} and driver {string}',
  async ({ operationsOptimumPage }, units: string, min: string, max: string, driver: string) => {
    await operationsOptimumPage.fillForm({ units, min, max, driver });
  },
);

When('the user saves the Operations operating window', async ({ operationsOptimumPage }) => {
  await operationsOptimumPage.save();
});

Then(
  'the {string} Operations row shows units {string}, min {string}, max {string} and driver {string}',
  async (
    { operationsOptimumPage },
    name: string,
    units: string,
    min: string,
    max: string,
    driver: string,
  ) => {
    await operationsOptimumPage.verifyRow(name, { units, min, max, driver });
  },
);

When(
  'the user edits and saves these Operations operating windows',
  async ({ operationsOptimumPage }, table: DataTable) => {
    for (const { name, values } of parseRows(table)) {
      await operationsOptimumPage.editRow(name, values);
    }
  },
);

Then(
  'the Operations Optimum Operating Window table shows these rows',
  async ({ operationsOptimumPage }, table: DataTable) => {
    for (const { name, values } of parseRows(table)) {
      await operationsOptimumPage.verifyRow(name, values);
    }
  },
);

Then(
  'the user deletes an existing Operations Optimum Operating Window file',
  async ({ operationsOptimumPage: { files } }) => {
    await files.ensureFile();
    await files.deleteFile();
  },
);

When(
  'the user uploads a file to Operations Optimum Operating Window',
  async ({ operationsOptimumPage: { files } }) => {
    await files.upload();
  },
);

Then(
  'the user cancels the Operations Optimum Operating Window delete action',
  async ({ operationsOptimumPage: { files } }) => {
    await files.cancelDelete();
  },
);

Then(
  'the user confirms the Operations Optimum Operating Window delete action',
  async ({ operationsOptimumPage: { files } }) => {
    await files.confirmDelete();
  },
);

Then(
  'the user uploads a second file to Operations Optimum Operating Window',
  async ({ operationsOptimumPage: { files } }) => {
    await files.uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second Operations Optimum Operating Window file to rename it to {string}',
  async ({ operationsOptimumPage: { files } }, newName: string) => {
    await files.beginRename(newName);
  },
);

Then(
  'the Operations Optimum Operating Window file is renamed to {string}',
  async ({ operationsOptimumPage: { files } }, newName: string) => {
    await files.verifyRenamed(newName);
  },
);

Then(
  'the user uploads an Operations Optimum Operating Window file to Schematic',
  async ({ operationsOptimumPage: { files } }) => {
    await files.uploadToSchematic();
  },
);

Then(
  'the user downloads the Operations Optimum Operating Window file',
  async ({ operationsOptimumPage: { files } }) => {
    await files.downloadFile();
  },
);

When(
  'the user attempts to overwrite the Operations Optimum Operating Window file',
  async ({ operationsOptimumPage: { files } }) => {
    await files.beginOverwrite();
  },
);

Then(
  'the user cancels the Operations Optimum Operating Window overwrite action',
  async ({ operationsOptimumPage: { files } }) => {
    await files.cancelOverwrite();
  },
);

Then(
  'the user overwrites the Operations Optimum Operating Window file',
  async ({ operationsOptimumPage: { files } }) => {
    await files.overwrite();
  },
);
