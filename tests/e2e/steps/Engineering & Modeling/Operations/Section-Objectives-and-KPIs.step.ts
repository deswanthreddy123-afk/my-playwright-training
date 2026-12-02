import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Operations under Engineering & Modeling',
  async ({ operationsObjectivesPage }) => {
    await operationsObjectivesPage.openOperations();
  },
);

Given(
  'the user selects the {string} tab for Operations Section Objectives and KPIs',
  async ({ operationsObjectivesPage }, name: string) => {
    await operationsObjectivesPage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Operations Section Objectives and KPIs panel',
  async ({ operationsObjectivesPage }) => {
    await operationsObjectivesPage.expandPanel();
  },
);

When(
  'the user enters {string} in the Operations {string} editor',
  async ({ operationsObjectivesPage }, text: string, editor: string) => {
    await operationsObjectivesPage.editor(editor).enterText(text);
  },
);

When(
  'the user clicks the empty area to save the Operations {string} text',
  async ({ operationsObjectivesPage }, editor: string) => {
    await operationsObjectivesPage.editor(editor).saveByClickingEmptyArea();
  },
);

When(
  'the user clicks Translate in the Operations {string} editor',
  async ({ operationsObjectivesPage }, editor: string) => {
    await operationsObjectivesPage.editor(editor).clickTranslate();
  },
);

Then(
  'the Operations {string} editor shows the text translated to English',
  async ({ operationsObjectivesPage }, editor: string) => {
    await operationsObjectivesPage.editor(editor).verifyTranslated();
  },
);

When(
  'the user reopens the Operations Section Objectives and KPIs panel from the saved design',
  async ({ operationsObjectivesPage }) => {
    await operationsObjectivesPage.reopenPanel();
  },
);

Then(
  'the saved text is shown in the Operations {string} editor',
  async ({ operationsObjectivesPage }, editor: string) => {
    await operationsObjectivesPage.editor(editor).verifySavedText();
  },
);
