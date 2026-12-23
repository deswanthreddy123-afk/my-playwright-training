import { createBdd } from 'playwright-bdd';
import { test } from '../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Planned Operations for Well Objectives and KPIs',
  async ({ wellObjectivesAndKpisPage }) => {
    await wellObjectivesAndKpisPage.openPlannedOperations();
  },
);

Given(
  'the user opens the {string} file subsection',
  async ({ wellObjectivesAndKpisPage }, name: string) => {
    await wellObjectivesAndKpisPage.expandSubsection(name);
  },
);

Then(
  'the user deletes all existing files in the planned operations subsection',
  async ({ wellObjectivesAndKpisPage }) => {
    await wellObjectivesAndKpisPage.deleteAllFiles();
  },
);

When(
  'the user uploads a file to the planned operations subsection',
  async ({ wellObjectivesAndKpisPage }) => {
    await wellObjectivesAndKpisPage.upload();
  },
);

Then(
  'the user cancels deleting a file in the planned operations subsection',
  async ({ wellObjectivesAndKpisPage }) => {
    await wellObjectivesAndKpisPage.cancelDelete();
  },
);

Then(
  'the user confirms deleting a file in the planned operations subsection',
  async ({ wellObjectivesAndKpisPage }) => {
    await wellObjectivesAndKpisPage.confirmDelete();
  },
);

Then(
  'the user uploads a second file to the planned operations subsection',
  async ({ wellObjectivesAndKpisPage }) => {
    await wellObjectivesAndKpisPage.uploadSecond();
  },
);

Then(
  'the user downloads the planned operations subsection file',
  async ({ wellObjectivesAndKpisPage }) => {
    await wellObjectivesAndKpisPage.downloadFile();
  },
);

When(
  'the user attempts to overwrite the planned operations subsection file',
  async ({ wellObjectivesAndKpisPage }) => {
    await wellObjectivesAndKpisPage.beginOverwrite();
  },
);

Then(
  'the user cancels overwriting the planned operations subsection file',
  async ({ wellObjectivesAndKpisPage }) => {
    await wellObjectivesAndKpisPage.cancelOverwrite();
  },
);

Then(
  'the user overwrites the planned operations subsection file',
  async ({ wellObjectivesAndKpisPage }) => {
    await wellObjectivesAndKpisPage.overwrite();
  },
);

When(
  'the user starts renaming the second planned operations subsection file to {string}',
  async ({ wellObjectivesAndKpisPage }, name: string) => {
    await wellObjectivesAndKpisPage.beginRename(name);
  },
);

Then(
  'the planned operations subsection file is renamed to {string}',
  async ({ wellObjectivesAndKpisPage }, name: string) => {
    await wellObjectivesAndKpisPage.verifyRenamed(name);
  },
);
