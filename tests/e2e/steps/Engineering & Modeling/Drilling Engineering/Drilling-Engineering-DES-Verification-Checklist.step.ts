import { createBdd, DataTable } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Drilling Engineering for the DES checklist',
  async ({ drillingEngineeringDesPage }) => {
    await drillingEngineeringDesPage.openDrillingEngineering();
  },
);

Given(
  'the user selects the {string} tab for the DES checklist',
  async ({ drillingEngineeringDesPage }, name: string) => {
    await drillingEngineeringDesPage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Drilling Engineering DES checklist panel',
  async ({ drillingEngineeringDesPage }) => {
    await drillingEngineeringDesPage.expandPanel();
  },
);

When(
  'the user clicks Edit on the Drilling Engineering DES checklist',
  async ({ drillingEngineeringDesPage }) => {
    await drillingEngineeringDesPage.startEditing();
  },
);

When(
  'the user selects Yes for every question in these DES checklist tabs',
  async ({ drillingEngineeringDesPage }, table: DataTable) => {
    const tabs = table.hashes().map((row) => {
      const questions = Number.parseInt(row['Questions'], 10);
      if (!Number.isInteger(questions) || questions <= 0) {
        throw new Error(`Invalid question count "${row['Questions']}" for tab "${row['Tab']}"`);
      }
      return { name: row['Tab'], questions };
    });
    await drillingEngineeringDesPage.selectYesInTabs(tabs);
  },
);

When(
  'the user saves the Drilling Engineering DES checklist',
  async ({ drillingEngineeringDesPage }) => {
    await drillingEngineeringDesPage.save();
  },
);

Then(
  'the saved Drilling Engineering DES checklist shows Yes for every question',
  async ({ drillingEngineeringDesPage }) => {
    await drillingEngineeringDesPage.verifySavedAnswers();
  },
);
