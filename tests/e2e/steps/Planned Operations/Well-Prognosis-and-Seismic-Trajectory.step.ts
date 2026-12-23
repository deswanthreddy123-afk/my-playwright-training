import { createBdd } from 'playwright-bdd';
import { test } from '../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given(
  'the user opens Planned Operations for Well Prognosis and Seismic Trajectory',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.openPlannedOperations();
  },
);

Given(
  'the user expands the Well Prognosis and Seismic Trajectory panel',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.expandPanel();
  },
);

Then(
  'the user deletes all existing Well Prognosis and Seismic Trajectory files',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.deleteAllFiles();
  },
);

When(
  'the user uploads a file to Well Prognosis and Seismic Trajectory',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.upload();
  },
);

Then(
  'the user cancels deleting a Well Prognosis and Seismic Trajectory file',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.cancelDelete();
  },
);

Then(
  'the user confirms deleting a Well Prognosis and Seismic Trajectory file',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.confirmDelete();
  },
);

Then(
  'the user uploads a second Well Prognosis and Seismic Trajectory file',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.uploadSecond();
  },
);

Then(
  'the user downloads the Well Prognosis and Seismic Trajectory file',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.downloadFile();
  },
);

When(
  'the user attempts to overwrite the Well Prognosis and Seismic Trajectory file',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.beginOverwrite();
  },
);

Then(
  'the user cancels overwriting the Well Prognosis and Seismic Trajectory file',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.cancelOverwrite();
  },
);

Then(
  'the user overwrites the Well Prognosis and Seismic Trajectory file',
  async ({ wellPrognosisAndSeismicTrajectoryPage }) => {
    await wellPrognosisAndSeismicTrajectoryPage.overwrite();
  },
);

When(
  'the user starts renaming the second Well Prognosis and Seismic Trajectory file to {string}',
  async ({ wellPrognosisAndSeismicTrajectoryPage }, name: string) => {
    await wellPrognosisAndSeismicTrajectoryPage.beginRename(name);
  },
);

Then(
  'the Well Prognosis and Seismic Trajectory file is renamed to {string}',
  async ({ wellPrognosisAndSeismicTrajectoryPage }, name: string) => {
    await wellPrognosisAndSeismicTrajectoryPage.verifyRenamed(name);
  },
);
