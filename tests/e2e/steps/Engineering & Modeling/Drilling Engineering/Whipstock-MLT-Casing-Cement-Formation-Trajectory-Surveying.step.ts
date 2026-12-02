import { createBdd, DataTable } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Drilling Engineering for the Whipstock MLT checklist',
  async ({ whipstockMltPage }) => {
    await whipstockMltPage.openDrillingEngineering();
  },
);

Given(
  'the user selects the {string} tab for the Whipstock MLT checklist',
  async ({ whipstockMltPage }, name: string) => {
    await whipstockMltPage.selectHoleSection(name);
  },
);

Given('the user expands the Whipstock MLT checklist panel', async ({ whipstockMltPage }) => {
  await whipstockMltPage.expandPanel();
});

When('the user clicks Edit on the Whipstock MLT checklist', async ({ whipstockMltPage }) => {
  await whipstockMltPage.startEditing();
});

When(
  'the user selects Yes for every question in these tabs',
  async ({ whipstockMltPage }, table: DataTable) => {
    const tabs = table.hashes().map((row) => {
      const questions = Number.parseInt(row['Questions'], 10);
      if (!Number.isInteger(questions) || questions <= 0) {
        throw new Error(`Invalid question count "${row['Questions']}" for tab "${row['Tab']}"`);
      }
      return { name: row['Tab'], questions };
    });
    await whipstockMltPage.selectYesInTabs(tabs);
  },
);

When('the user saves the Whipstock MLT checklist', async ({ whipstockMltPage }) => {
  await whipstockMltPage.save();
});

Then(
  'the saved Whipstock MLT checklist shows Yes for every question',
  async ({ whipstockMltPage }) => {
    await whipstockMltPage.verifySavedAnswers();
  },
);
