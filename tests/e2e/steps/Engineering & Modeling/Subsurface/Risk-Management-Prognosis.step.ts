import { createBdd } from 'playwright-bdd';
import { test } from '../../../../../src/fixtures/bdd-fixtures';
import type {
  RpcName,
  SolutionName,
} from '../../../../../src/pages/Engineering & Modeling/Drilling Engineering/risk-management-prognosis.page';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Subsurface for Risk Management + Prognosis',
  async ({ subsurfaceRiskPage }) => {
    await subsurfaceRiskPage.openSubsurface();
  },
);

Given(
  'the user selects the {string} tab for Subsurface Risk Management + Prognosis',
  async ({ subsurfaceRiskPage }, name: string) => {
    await subsurfaceRiskPage.selectHoleSection(name);
  },
);

Given(
  'the user expands the Subsurface Risk Management + Prognosis panel',
  async ({ subsurfaceRiskPage }) => {
    await subsurfaceRiskPage.expandPanel();
  },
);

When(
  'the user clicks Add Row in Subsurface Risk Management + Prognosis',
  async ({ subsurfaceRiskPage }) => {
    await subsurfaceRiskPage.clickAddRow();
  },
);

When(
  'the user enters {string} in the Subsurface Risk field',
  async ({ subsurfaceRiskPage }, text: string) => {
    await subsurfaceRiskPage.enterRisk(text);
  },
);

When(
  'the user enters {string} in the Subsurface Consequences field',
  async ({ subsurfaceRiskPage }, text: string) => {
    await subsurfaceRiskPage.enterConsequences(text);
  },
);

When(
  'the user sets the Subsurface {string} to severity {string} and probability {string}',
  async ({ subsurfaceRiskPage }, rpc: string, severity: string, probability: string) => {
    await subsurfaceRiskPage.setRpc(rpc as RpcName, severity, probability);
  },
);

When(
  'the user edits and confirms the Subsurface {word} text {string}',
  async ({ subsurfaceRiskPage }, field: string, text: string) => {
    await subsurfaceRiskPage.editAndConfirm(field as SolutionName, text);
  },
);

Then(
  'the Subsurface Add button is disabled while the Residual RPC is not set',
  async ({ subsurfaceRiskPage }) => {
    await subsurfaceRiskPage.verifyAddDisabled();
  },
);

Then('the Subsurface Add button is enabled', async ({ subsurfaceRiskPage }) => {
  await subsurfaceRiskPage.verifyAddEnabled();
});

When(
  'the user clicks Add in Subsurface Risk Management + Prognosis',
  async ({ subsurfaceRiskPage }) => {
    await subsurfaceRiskPage.clickAdd();
  },
);

Then(
  'the new risk row is shown in the Subsurface Risk Management + Prognosis table',
  async ({ subsurfaceRiskPage }) => {
    await subsurfaceRiskPage.verifyRowAdded();
  },
);
