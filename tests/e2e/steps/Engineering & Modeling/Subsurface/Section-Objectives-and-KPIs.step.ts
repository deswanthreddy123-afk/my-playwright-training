import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Subsurface under Engineering & Modeling',
  async ({ subsurfaceObjectivesPage }) => {
    await subsurfaceObjectivesPage.openSubsurface();
  },
);

Given(
  'the user selects the {string} tab for Subsurface Section Objectives and KPIs',
  async ({ subsurfaceObjectivesPage }, name: string) => {
    await subsurfaceObjectivesPage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Subsurface Section Objectives and KPIs panel',
  async ({ subsurfaceObjectivesPage }) => {
    await subsurfaceObjectivesPage.expandPanel();
  },
);

When(
  'the user enters {string} in the Subsurface {string} editor',
  async ({ subsurfaceObjectivesPage }, text: string, editor: string) => {
    await subsurfaceObjectivesPage.editor(editor).enterText(text);
  },
);

When(
  'the user clicks the empty area to save the Subsurface {string} text',
  async ({ subsurfaceObjectivesPage }, editor: string) => {
    await subsurfaceObjectivesPage.editor(editor).saveByClickingEmptyArea();
  },
);

When(
  'the user clicks Translate in the Subsurface {string} editor',
  async ({ subsurfaceObjectivesPage }, editor: string) => {
    await subsurfaceObjectivesPage.editor(editor).clickTranslate();
  },
);

Then(
  'the Subsurface {string} editor shows the text translated to English',
  async ({ subsurfaceObjectivesPage }, editor: string) => {
    await subsurfaceObjectivesPage.editor(editor).verifyTranslated();
  },
);

When(
  'the user reopens the Subsurface Section Objectives and KPIs panel from the saved design',
  async ({ subsurfaceObjectivesPage }) => {
    await subsurfaceObjectivesPage.reopenPanel();
  },
);

Then(
  'the saved text is shown in the Subsurface {string} editor',
  async ({ subsurfaceObjectivesPage }, editor: string) => {
    await subsurfaceObjectivesPage.editor(editor).verifySavedText();
  },
);
