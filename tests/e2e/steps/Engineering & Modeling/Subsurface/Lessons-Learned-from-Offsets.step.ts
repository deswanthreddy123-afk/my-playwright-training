import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Subsurface for Lessons Learned from Offsets',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.openSubsurface();
  },
);

Given(
  'the user selects the {string} tab for Subsurface Lessons Learned from Offsets',
  async ({ subsurfaceLessonsLearnedPage }, name: string) => {
    await subsurfaceLessonsLearnedPage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Subsurface Lessons Learned from Offsets panel',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.expandPanel();
  },
);

Then(
  'the user deletes an existing Subsurface Lessons Learned from Offsets file',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.ensureFile();
    await subsurfaceLessonsLearnedPage.deleteFile();
  },
);

When(
  'the user uploads a file to Subsurface Lessons Learned from Offsets',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.upload();
  },
);

Then(
  'the user cancels the Subsurface Lessons Learned from Offsets delete action',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.cancelDelete();
  },
);

Then(
  'the user confirms the Subsurface Lessons Learned from Offsets delete action',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.confirmDelete();
  },
);

Then(
  'the user uploads a second file to Subsurface Lessons Learned from Offsets',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.uploadSecond();
  },
);

When(
  'the user clicks the Rename button for the second Subsurface Lessons Learned from Offsets file to rename it to {string}',
  async ({ subsurfaceLessonsLearnedPage }, newName: string) => {
    await subsurfaceLessonsLearnedPage.beginRename(newName);
  },
);

Then(
  'the Subsurface Lessons Learned from Offsets file is renamed to {string}',
  async ({ subsurfaceLessonsLearnedPage }, newName: string) => {
    await subsurfaceLessonsLearnedPage.verifyRenamed(newName);
  },
);

Then(
  'the user uploads a Subsurface Lessons Learned from Offsets file to Schematic',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.uploadToSchematic();
  },
);

Then(
  'the user downloads the Subsurface Lessons Learned from Offsets file',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.downloadFile();
  },
);

When(
  'the user attempts to overwrite the Subsurface Lessons Learned from Offsets file',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.beginOverwrite();
  },
);

Then(
  'the user cancels the Subsurface Lessons Learned from Offsets overwrite action',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.cancelOverwrite();
  },
);

Then(
  'the user overwrites the Subsurface Lessons Learned from Offsets file',
  async ({ subsurfaceLessonsLearnedPage }) => {
    await subsurfaceLessonsLearnedPage.overwrite();
  },
);
