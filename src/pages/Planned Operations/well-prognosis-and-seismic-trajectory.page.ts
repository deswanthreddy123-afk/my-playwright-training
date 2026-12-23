import { Locator } from '@playwright/test';
import { PlannedOperationsFilePanelPage } from './planned-operations-file-panel.page';

export class WellPrognosisAndSeismicTrajectoryPage extends PlannedOperationsFilePanelPage {
  protected get wrapper(): Locator {
    return this.page.locator('digital-dos-panel-wrapper').filter({
      has: this.page.locator('.panel-title').filter({
        hasText: /^\s*Well Prognosis and Seismic Trajectory\s*$/,
      }),
    });
  }

  protected get panel(): Locator {
    return this.wrapper;
  }

  protected get uploadName(): string {
    return 'planned-operations-prognosis.jpg';
  }

  protected get secondUploadName(): string {
    return 'planned-operations-prognosis-second.jpg';
  }
}
