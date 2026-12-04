import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Drilling Engineering for Bit & Hole Opener Details',
  async ({ bitHoleOpenerPage }) => {
    await bitHoleOpenerPage.openDrillingEngineering();
  },
);

Given(
  'the user selects the {string} tab for Bit & Hole Opener Details',
  async ({ bitHoleOpenerPage }, name: string) => {
    await bitHoleOpenerPage.selectHoleSection(name);
  },
);

Given('the user expands the Bit & Hole Opener Details panel', async ({ bitHoleOpenerPage }) => {
  await bitHoleOpenerPage.expandPanel();
});

Then(
  'the user deletes an existing file in the {string} Bit & Hole Opener section',
  async ({ bitHoleOpenerPage }, section: string) => {
    await bitHoleOpenerPage.section(section).ensureFile();
    await bitHoleOpenerPage.section(section).deleteFile();
  },
);

When(
  'the user uploads a file to the {string} Bit & Hole Opener section',
  async ({ bitHoleOpenerPage }, section: string) => {
    await bitHoleOpenerPage.section(section).upload();
  },
);

Then(
  'the user cancels the delete action in the {string} Bit & Hole Opener section',
  async ({ bitHoleOpenerPage }, section: string) => {
    await bitHoleOpenerPage.section(section).cancelDelete();
  },
);

Then(
  'the user confirms the delete action in the {string} Bit & Hole Opener section',
  async ({ bitHoleOpenerPage }, section: string) => {
    await bitHoleOpenerPage.section(section).confirmDelete();
  },
);

Then(
  'the user uploads a second file to the {string} Bit & Hole Opener section',
  async ({ bitHoleOpenerPage }, section: string) => {
    await bitHoleOpenerPage.section(section).uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second file in the {string} Bit & Hole Opener section to rename it to {string}',
  async ({ bitHoleOpenerPage }, section: string, newName: string) => {
    await bitHoleOpenerPage.section(section).beginRename(newName);
  },
);

Then(
  'the {string} Bit & Hole Opener section shows the file renamed to {string}',
  async ({ bitHoleOpenerPage }, section: string, newName: string) => {
    await bitHoleOpenerPage.section(section).verifyRenamed(newName);
  },
);

Then(
  'the user uploads a file to Schematic from the {string} Bit & Hole Opener section',
  async ({ bitHoleOpenerPage }, section: string) => {
    await bitHoleOpenerPage.section(section).uploadToSchematic();
  },
);

Then(
  'the user downloads the file from the {string} Bit & Hole Opener section',
  async ({ bitHoleOpenerPage }, section: string) => {
    await bitHoleOpenerPage.section(section).downloadFile();
  },
);

When(
  'the user attempts to overwrite the file in the {string} Bit & Hole Opener section',
  async ({ bitHoleOpenerPage }, section: string) => {
    await bitHoleOpenerPage.section(section).beginOverwrite();
  },
);

Then(
  'the user cancels the overwrite action in the {string} Bit & Hole Opener section',
  async ({ bitHoleOpenerPage }, section: string) => {
    await bitHoleOpenerPage.section(section).cancelOverwrite();
  },
);

Then(
  'the user overwrites the file in the {string} Bit & Hole Opener section',
  async ({ bitHoleOpenerPage }, section: string) => {
    await bitHoleOpenerPage.section(section).overwrite();
  },
);
