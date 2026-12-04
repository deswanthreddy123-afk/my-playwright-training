import { expect, Locator } from '@playwright/test';
import { dismissReleaseNotice } from '../Engineering & Modeling/Drilling Engineering/hole-section';
import { TrajectoryFilePanelPage } from '../trajectory-file-panel.page';

// The Basis of Design panel on the Well Details page. It only takes PDF files, so this
// panel uploads its own PDF; every other panel keeps using testdata/Testing.jpg.
export class BasisOfDesignPage extends TrajectoryFilePanelPage {
  uploadFilePath = 'C:\\Users\\Deswanth.Reddy\\Downloads\\VRental-receipt-VR-107-98.pdf';

  protected get uploadName(): string {
    return 'VRental-receipt-VR-107-98.pdf';
  }

  protected get secondUploadName(): string {
    return 'VRental-receipt-second.pdf';
  }

  protected get uploadMimeType(): string {
    return 'application/pdf';
  }

  protected get panel(): Locator {
    return this.page.locator('digital-dos-panel-wrapper').filter({
      has: this.page.locator('.panel-title').filter({ hasText: /^\s*Basis of Design\s*$/ }),
    });
  }

  async openWellDetails(): Promise<void> {
    await this.openWellDetailsPage();
  }

  async expandPanel(): Promise<void> {
    await dismissReleaseNotice(this.page);
    await expect(this.panel).toHaveCount(1, { timeout: 30000 });
    await super.expandPanel();
  }

  // There is no separate Schematic transfer in the app, so this is the ordinary upload.
  async uploadToSchematic(): Promise<void> {
    await this.upload();
  }
}
