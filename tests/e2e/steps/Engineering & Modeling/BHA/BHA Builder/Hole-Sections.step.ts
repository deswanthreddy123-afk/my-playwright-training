import { createBdd, DataTable } from 'playwright-bdd';
import { test } from '../../../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given('the user opens BHA Builder', async ({ bhaBuilderPage }) => {
  await bhaBuilderPage.openBhaBuilder();
});

When('the user opens the Create New Case dialog', async ({ bhaBuilderPage }) => {
  await bhaBuilderPage.openCreateCaseDialog();
});

When('the user enters {string} as the case name', async ({ bhaBuilderPage }, name: string) => {
  await bhaBuilderPage.enterCaseName(name);
});

When('the user clicks Create', async ({ bhaBuilderPage }) => {
  await bhaBuilderPage.createCase();
});

Then('the {string} case is shown in BHA Builder', async ({ bhaBuilderPage }, name: string) => {
  await bhaBuilderPage.verifyCaseVisible(name);
});

When('the user opens the 28 inch hole section', async ({ bhaBuilderPage }) => {
  await bhaBuilderPage.open28InchSection();
});

When(
  'the user selects {string} as the case type for {string}',
  async ({ bhaBuilderPage }, type: string, name: string) => {
    await bhaBuilderPage.selectCaseType(name, type);
  },
);

Then(
  'the {string} case has the saved case type {string}',
  async ({ bhaBuilderPage }, name: string, type: string) => {
    await bhaBuilderPage.verifyCaseType(name, type);
  },
);

When(
  'the user copies the {string} case as {string}',
  async ({ bhaBuilderPage }, name: string, copyName: string) => {
    await bhaBuilderPage.copyCase(name, copyName);
  },
);

Then('the copied case {string} is saved', async ({ bhaBuilderPage }, name: string) => {
  await bhaBuilderPage.verifyCopiedCase(name);
});

When('the user downloads the {string} case as Excel', async ({ bhaBuilderPage }, name: string) => {
  await bhaBuilderPage.downloadCaseExcel(name);
});

Then('the case Excel file is downloaded', async ({ bhaBuilderPage }) => {
  await bhaBuilderPage.verifyCaseExcelDownload();
});

When('the user loads the {string} case', async ({ bhaBuilderPage }, name: string) => {
  await bhaBuilderPage.loadCase(name);
});

When('the user adds these BHA components:', async ({ bhaBuilderPage }, table: DataTable) => {
  const components = table.hashes().map(({ Component }) => Component);
  await bhaBuilderPage.addComponents(components);
});

Then('all requested BHA components are shown', async ({ bhaBuilderPage }) => {
  await bhaBuilderPage.verifyComponents();
});

When(
  'the user adds the 28 inch 345W EBXT12R Halliburton bit below the last MWD',
  async ({ bhaBuilderPage }) => {
    await bhaBuilderPage.add28InchBit();
  },
);

Then('the 28 inch bit is saved below the MWD components', async ({ bhaBuilderPage }) => {
  await bhaBuilderPage.verify28InchBit();
});
