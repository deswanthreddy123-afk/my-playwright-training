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
  'the user opens Drilling Engineering for Optimum Operating Window',
  async ({ optimumOperatingWindowPage }) => {
    await optimumOperatingWindowPage.openDrillingEngineering();
  },
);

Given(
  'the user selects the {string} tab for Optimum Operating Window',
  async ({ optimumOperatingWindowPage }, name: string) => {
    await optimumOperatingWindowPage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Optimum Operating Window panel',
  async ({ optimumOperatingWindowPage }) => {
    await optimumOperatingWindowPage.expandPanel();
  },
);

When(
  'the user clicks Edit on the {string} operating window',
  async ({ optimumOperatingWindowPage }, name: string) => {
    await optimumOperatingWindowPage.clickEdit(name);
  },
);

When(
  'the user fills the operating window with units {string}, min {string}, max {string} and driver {string}',
  async (
    { optimumOperatingWindowPage },
    units: string,
    min: string,
    max: string,
    driver: string,
  ) => {
    await optimumOperatingWindowPage.fillForm({ units, min, max, driver });
  },
);

When('the user saves the operating window', async ({ optimumOperatingWindowPage }) => {
  await optimumOperatingWindowPage.save();
});

Then(
  'the {string} row shows units {string}, min {string}, max {string} and driver {string}',
  async (
    { optimumOperatingWindowPage },
    name: string,
    units: string,
    min: string,
    max: string,
    driver: string,
  ) => {
    await optimumOperatingWindowPage.verifyRow(name, { units, min, max, driver });
  },
);

When(
  'the user edits and saves these operating windows',
  async ({ optimumOperatingWindowPage }, table: DataTable) => {
    for (const { name, values } of parseRows(table)) {
      await optimumOperatingWindowPage.editRow(name, values);
    }
  },
);

Then(
  'the Optimum Operating Window table shows these rows',
  async ({ optimumOperatingWindowPage }, table: DataTable) => {
    for (const { name, values } of parseRows(table)) {
      await optimumOperatingWindowPage.verifyRow(name, values);
    }
  },
);

Then(
  'the user deletes an existing Optimum Operating Window file',
  async ({ optimumOperatingWindowPage: { files } }) => {
    await files.ensureFile();
    await files.deleteFile();
  },
);

When(
  'the user uploads a file to Optimum Operating Window',
  async ({ optimumOperatingWindowPage: { files } }) => {
    await files.upload();
  },
);

Then(
  'the user cancels the Optimum Operating Window delete action',
  async ({ optimumOperatingWindowPage: { files } }) => {
    await files.cancelDelete();
  },
);

Then(
  'the user confirms the Optimum Operating Window delete action',
  async ({ optimumOperatingWindowPage: { files } }) => {
    await files.confirmDelete();
  },
);

Then(
  'the user uploads a second file to Optimum Operating Window',
  async ({ optimumOperatingWindowPage: { files } }) => {
    await files.uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second Optimum Operating Window file to rename it to {string}',
  async ({ optimumOperatingWindowPage: { files } }, newName: string) => {
    await files.beginRename(newName);
  },
);

Then(
  'the Optimum Operating Window file is renamed to {string}',
  async ({ optimumOperatingWindowPage: { files } }, newName: string) => {
    await files.verifyRenamed(newName);
  },
);

Then(
  'the user uploads an Optimum Operating Window file to Schematic',
  async ({ optimumOperatingWindowPage: { files } }) => {
    await files.uploadToSchematic();
  },
);

Then(
  'the user downloads the Optimum Operating Window file',
  async ({ optimumOperatingWindowPage: { files } }) => {
    await files.downloadFile();
  },
);

When(
  'the user attempts to overwrite the Optimum Operating Window file',
  async ({ optimumOperatingWindowPage: { files } }) => {
    await files.beginOverwrite();
  },
);

Then(
  'the user cancels the Optimum Operating Window overwrite action',
  async ({ optimumOperatingWindowPage: { files } }) => {
    await files.cancelOverwrite();
  },
);

Then(
  'the user overwrites the Optimum Operating Window file',
  async ({ optimumOperatingWindowPage: { files } }) => {
    await files.overwrite();
  },
);
