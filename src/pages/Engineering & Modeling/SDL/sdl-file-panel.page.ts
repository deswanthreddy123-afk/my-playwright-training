import { Locator } from '@playwright/test';
import { TrajectoryFilePanelPage } from '../../trajectory-file-panel.page';
import { dismissReleaseNotice } from '../Drilling Engineering/hole-section';

// An image/PDF upload panel on Engineering & Modeling > SDL. The page has no hole-section
// tabs, so each panel is found by its title.
export abstract class SdlFilePanelPage extends TrajectoryFilePanelPage {
  protected abstract get panelTitle(): RegExp;

  protected get panel(): Locator {
    return this.page.locator('digital-dos-panel-wrapper').filter({
      has: this.page.locator('.panel-title').filter({ hasText: this.panelTitle }),
    });
  }

  async openSdl(): Promise<void> {
    await this.openEngineeringModelingSdl();
  }

  async expandPanel(): Promise<void> {
    await dismissReleaseNotice(this.page);
    await super.expandPanel();
  }

  // There is no separate Schematic transfer in the app, so this is the ordinary upload.
  async uploadToSchematic(): Promise<void> {
    await this.upload();
  }
}
