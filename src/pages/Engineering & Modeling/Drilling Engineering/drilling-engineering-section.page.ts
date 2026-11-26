import { expect, Locator } from '@playwright/test';
import { LoginPage } from '../../login.page';
import { dismissReleaseNotice, holeSectionPanel, selectHoleSectionTab } from './hole-section';

// A section panel on Engineering & Modeling > Drilling Engineering.
export abstract class DrillingEngineeringSectionPage extends LoginPage {
  protected holeSection = '';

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

  protected async dismissReleaseNotice(): Promise<void> {
    await dismissReleaseNotice(this.page);
  }

  async expandPanel(): Promise<void> {
    await this.dismissReleaseNotice();
    await this.panel.getByLabel('Expand panel').click();
    await expect(this.panel.locator('.p-panel-content-container')).toBeVisible();
  }
}
