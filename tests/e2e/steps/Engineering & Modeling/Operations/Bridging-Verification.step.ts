import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';
import type { BridgingAnswer } from '../../../../../src/pages/Engineering & Modeling/Operations/bridging-verification.page';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Operations for the "Bridging Verification" section',
  async ({ operationsBridgingPage }) => {
    await operationsBridgingPage.openOperations();
  },
);

Given(
  'the user selects the {string} tab for the "Bridging Verification" Operations section',
  async ({ operationsBridgingPage }, tab: string) => {
    await operationsBridgingPage.selectHoleSection(tab);
  },
);

Given(
  'the user expands the "Bridging Verification" Operations section panel',
  async ({ operationsBridgingPage }) => {
    await operationsBridgingPage.expandPanel();
  },
);

When(
  'the user clicks the Edit button for the {string} Bridging Verification row',
  async ({ operationsBridgingPage }, item: string) => {
    await operationsBridgingPage.clickEdit(item);
  },
);

When(
  'the user selects {string} for Verified in the Bridging Verification form',
  async ({ operationsBridgingPage }, answer: string) => {
    await operationsBridgingPage.chooseVerified(answer as BridgingAnswer);
  },
);

When(
  'the user enters {string} as the Bridging Verification signature',
  async ({ operationsBridgingPage }, text: string) => {
    await operationsBridgingPage.enterSignature(text);
  },
);

When(
  'the user clicks Save in the Bridging Verification form',
  async ({ operationsBridgingPage }) => {
    await operationsBridgingPage.save();
  },
);

Then(
  'the {string} Bridging Verification row shows Verified {string} and signature {string}',
  async ({ operationsBridgingPage }, item: string, answer: string, signature: string) => {
    await operationsBridgingPage.verifyRow(item, answer as BridgingAnswer, signature);
  },
);

When(
  'the user fills and saves each Bridging Verification row:',
  async ({ operationsBridgingPage }, table: { hashes: () => Record<string, string>[] }) => {
    for (const row of table.hashes()) {
      await operationsBridgingPage.fillRow(
        row['Bridging CP1-CP2-CP3'],
        row['Verified'] as BridgingAnswer,
        row['Signature'],
      );
    }
  },
);

Then(
  'all five Bridging Verification rows show the saved answers:',
  async ({ operationsBridgingPage }, table: { hashes: () => Record<string, string>[] }) => {
    for (const row of table.hashes()) {
      await operationsBridgingPage.verifyRow(
        row['Bridging CP1-CP2-CP3'],
        row['Verified'] as BridgingAnswer,
        row['Signature'],
      );
    }
  },
);
