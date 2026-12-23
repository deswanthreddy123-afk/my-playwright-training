import { expect, Locator } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { dismissReleaseNotice } from '../Engineering & Modeling/Drilling Engineering/hole-section';
import { TrajectoryFilePanelPage } from '../trajectory-file-panel.page';

export abstract class PlannedOperationsFilePanelPage extends TrajectoryFilePanelPage {
  protected abstract get wrapper(): Locator;

  protected async expandWrapper(): Promise<void> {
    await dismissReleaseNotice(this.page);
    await expect(this.wrapper).toHaveCount(1, { timeout: 30000 });
    const toggle = this.wrapper.getByLabel(/^(Expand|Collapse) panel$/);
    await expect(toggle).toBeVisible();
    if ((await toggle.getAttribute('aria-label')) === 'Expand panel') {
      await toggle.click();
    }
    await expect(this.panel).toBeVisible();
  }

  async expandPanel(): Promise<void> {
    await this.expandWrapper();
    await this.panel.locator('input[type="file"]').waitFor({ state: 'attached', timeout: 30000 });
  }

  async beginOverwrite(): Promise<void> {
    await this.ensureFile();
    await this.panel.locator('input[type="file"]').setInputFiles({
      name: this.uploadName,
      mimeType: this.uploadMimeType,
      buffer: await readFile(this.uploadFilePath),
    });
    const dialog = this.page.getByRole('alertdialog').filter({ visible: true });
    await expect(dialog).toContainText(`The file "${this.uploadName}" already exists.`);
    await expect(dialog.getByRole('button', { name: 'Overwrite', exact: true })).toBeVisible();
  }
}
