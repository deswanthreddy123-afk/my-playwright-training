import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given('the user opens Drilling Engineering for BHA', async ({ bhaPage }) => {
  await bhaPage.openDrillingEngineering();
});

Given('the user selects the {string} tab for BHA', async ({ bhaPage }, name: string) => {
  await bhaPage.selectHoleSection(name);
});

Given('the user expands the BHA panel', async ({ bhaPage }) => {
  await bhaPage.expandPanel();
});

Then(
  'the user deletes an existing file in the {string} BHA section',
  async ({ bhaPage }, section: string) => {
    await bhaPage.section(section).ensureFile();
    await bhaPage.section(section).deleteFile();
  },
);

When(
  'the user uploads a file to the {string} BHA section',
  async ({ bhaPage }, section: string) => {
    await bhaPage.section(section).upload();
  },
);

Then(
  'the user cancels the delete action in the {string} BHA section',
  async ({ bhaPage }, section: string) => {
    await bhaPage.section(section).cancelDelete();
  },
);

Then(
  'the user confirms the delete action in the {string} BHA section',
  async ({ bhaPage }, section: string) => {
    await bhaPage.section(section).confirmDelete();
  },
);

Then(
  'the user uploads a second file to the {string} BHA section',
  async ({ bhaPage }, section: string) => {
    await bhaPage.section(section).uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second file in the {string} BHA section to rename it to {string}',
  async ({ bhaPage }, section: string, newName: string) => {
    await bhaPage.section(section).beginRename(newName);
  },
);

Then(
  'the {string} BHA section shows the file renamed to {string}',
  async ({ bhaPage }, section: string, newName: string) => {
    await bhaPage.section(section).verifyRenamed(newName);
  },
);

Then(
  'the user uploads a file to Schematic from the {string} BHA section',
  async ({ bhaPage }, section: string) => {
    await bhaPage.section(section).uploadToSchematic();
  },
);

Then(
  'the user downloads the file from the {string} BHA section',
  async ({ bhaPage }, section: string) => {
    await bhaPage.section(section).downloadFile();
  },
);

When(
  'the user attempts to overwrite the file in the {string} BHA section',
  async ({ bhaPage }, section: string) => {
    await bhaPage.section(section).beginOverwrite();
  },
);

Then(
  'the user cancels the overwrite action in the {string} BHA section',
  async ({ bhaPage }, section: string) => {
    await bhaPage.section(section).cancelOverwrite();
  },
);

Then(
  'the user overwrites the file in the {string} BHA section',
  async ({ bhaPage }, section: string) => {
    await bhaPage.section(section).overwrite();
  },
);
