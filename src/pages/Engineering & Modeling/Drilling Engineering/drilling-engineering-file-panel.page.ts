import { expect, Locator } from '@playwright/test';
import { TrajectoryFilePanelPage } from '../../trajectory-file-panel.page';
import { dismissReleaseNotice, holeSectionPanel, selectHoleSectionTab } from './hole-section';

// A file-upload panel on Engineering & Modeling > Drilling Engineering.
export abstract class DrillingEngineeringFilePanelPage extends TrajectoryFilePanelPage {
  private holeSection = '';

  protected abstract get panelTitle(): RegExp;

  protected get panel(): Locator {
    return holeSectionPanel(this.page, this.holeSection, this.panelTitle);
  }

  async openDrillingEngineering(): Promise<void> {
    await this.openEngineeringModelingDrillingEngineering();
  }

  async selectHoleSection(name: string): Promise<void> {
    this.holeSection = name;
    await selectHoleSectionTab(this.page, name);
    await expect(this.panel).toHaveCount(1, { timeout: 30000 });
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
