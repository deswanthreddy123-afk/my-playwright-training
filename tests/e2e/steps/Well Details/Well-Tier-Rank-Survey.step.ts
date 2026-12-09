import { createBdd } from 'playwright-bdd';
import { test } from '../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Well Details for the Well Tier Rank Survey section',
  async ({ wellTierRankSurveyPage }) => {
    await wellTierRankSurveyPage.openWellDetails();
  },
);

Given('the user expands the Well Tier Rank Survey panel', async ({ wellTierRankSurveyPage }) => {
  await wellTierRankSurveyPage.expandPanel();
});

When(
  'the user clicks the Edit button in the Well Tier Rank Survey',
  async ({ wellTierRankSurveyPage }) => {
    await wellTierRankSurveyPage.clickEdit();
  },
);

When(
  'the user clicks No to all under {string} in the Well Tier Rank Survey',
  async ({ wellTierRankSurveyPage }, fieldset: string) => {
    await wellTierRankSurveyPage.clickNoToAll(fieldset);
  },
);

Then(
  'every answer under {string} in the Well Tier Rank Survey is No',
  async ({ wellTierRankSurveyPage }, fieldset: string) => {
    await wellTierRankSurveyPage.verifyAllNo(fieldset);
  },
);

When(
  'the user selects {string} for {string} under {string} in the Well Tier Rank Survey',
  async ({ wellTierRankSurveyPage }, answer: string, question: string, fieldset: string) => {
    await wellTierRankSurveyPage.selectAnswer(fieldset, question, answer);
  },
);

Then(
  'the answer {string} is selected for {string} under {string} in the Well Tier Rank Survey',
  async ({ wellTierRankSurveyPage }, answer: string, question: string, fieldset: string) => {
    await wellTierRankSurveyPage.verifyAnswer(fieldset, question, answer);
  },
);

When(
  'the user clicks the Save button in the Well Tier Rank Survey',
  async ({ wellTierRankSurveyPage }) => {
    await wellTierRankSurveyPage.save();
  },
);
