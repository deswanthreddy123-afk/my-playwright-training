import { createBdd, DataTable } from 'playwright-bdd';
import { test } from '../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given('the user opens Planned Operations for Time vs Depth', async ({ timeVsDepthPage }) => {
  await timeVsDepthPage.openPlannedOperations();
});

Given('the user expands the Time vs Depth panel', async ({ timeVsDepthPage }) => {
  await timeVsDepthPage.expandPanel();
});

When('the user opens the Add Hole Section drawer', async ({ timeVsDepthPage }) => {
  await timeVsDepthPage.openDrawer();
});

When(
  'the user selects hole section {string} for Time vs Depth',
  async ({ timeVsDepthPage }, section: string) => {
    await timeVsDepthPage.selectHoleSection(section);
  },
);

When('the user enters the Time vs Depth values:', async ({ timeVsDepthPage }, table: DataTable) => {
  await timeVsDepthPage.fillValues(
    table.hashes().map(({ Field, Value }) => ({ field: Field, value: Value })),
  );
});

When(
  'the user selects mud type {string}, temperature {string} and HPM ZSPO {string}',
  async ({ timeVsDepthPage }, mud: string, temperature: string, hpm: string) => {
    await timeVsDepthPage.selectDetails(mud, temperature, hpm);
  },
);

When('the user selects all available BHA items for Time vs Depth', async ({ timeVsDepthPage }) => {
  await timeVsDepthPage.selectAllBhas();
});

Then(
  'the Time vs Depth intervals are calculated as {string} and {string}',
  async ({ timeVsDepthPage }, md: string, tvd: string) => {
    await timeVsDepthPage.verifyIntervals(md, tvd);
  },
);

When('the user adds the Time vs Depth hole section', async ({ timeVsDepthPage }) => {
  await timeVsDepthPage.addHoleSection();
});

Then('the new Time vs Depth row is saved', async ({ timeVsDepthPage }) => {
  await timeVsDepthPage.verifySavedRow();
});

When('the user unlocks the Time vs Depth delete buttons', async ({ timeVsDepthPage }) => {
  await timeVsDepthPage.unlockDeleteButtons();
});

Then('the Time vs Depth delete buttons are enabled', async ({ timeVsDepthPage }) => {
  await timeVsDepthPage.verifyDeleteButtonsUnlocked();
});

Given('the user creates a contingency hole section for deletion', async ({ timeVsDepthPage }) => {
  await timeVsDepthPage.createDisposableHoleSection();
});

When(
  'the user deletes the test-created Time vs Depth hole section',
  async ({ timeVsDepthPage }) => {
    await timeVsDepthPage.deleteDisposableHoleSection();
  },
);

Then('the test-created Time vs Depth hole section is deleted', async ({ timeVsDepthPage }) => {
  await timeVsDepthPage.verifyDisposableHoleSectionDeleted();
});
