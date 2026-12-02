import { createBdd } from 'playwright-bdd';
import { test } from '../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens the Deswanth Design for Surveying Program',
  async ({ surveyingProgramPage }) => {
    await surveyingProgramPage.open();
  },
);

Given(
  'the user selects the {string} tab for Surveying Program',
  async ({ surveyingProgramPage }, name: string) => {
    await surveyingProgramPage.selectHoleSection(name);
  },
);

Given('the user expands the Surveying Program panel', async ({ surveyingProgramPage }) => {
  await surveyingProgramPage.expandPanel();
});

When(
  'the user enters {string} in the Surveying Program {string} editor',
  async ({ surveyingProgramPage }, text: string, editor: string) => {
    await surveyingProgramPage.editor(editor).enterText(text);
  },
);

When(
  'the user clicks the empty area to save the Surveying Program {string} text',
  async ({ surveyingProgramPage }, editor: string) => {
    await surveyingProgramPage.editor(editor).saveByClickingEmptyArea();
  },
);

When(
  'the user clicks Translate in the Surveying Program {string} editor',
  async ({ surveyingProgramPage }, editor: string) => {
    await surveyingProgramPage.editor(editor).clickTranslate();
  },
);

Then(
  'the Surveying Program {string} editor shows the text translated to English',
  async ({ surveyingProgramPage }, editor: string) => {
    await surveyingProgramPage.editor(editor).verifyTranslated();
  },
);

When(
  'the user reopens the Surveying Program panel from the saved design',
  async ({ surveyingProgramPage }) => {
    await surveyingProgramPage.reopenPanel();
  },
);

Then(
  'the saved text is shown in the Surveying Program {string} editor',
  async ({ surveyingProgramPage }, editor: string) => {
    await surveyingProgramPage.editor(editor).verifySavedText();
  },
);
