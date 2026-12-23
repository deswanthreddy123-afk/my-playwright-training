import { expect, Locator } from '@playwright/test';
import { URL } from 'node:url';
import { dismissReleaseNotice } from '../Engineering & Modeling/Drilling Engineering/hole-section';
import { TrajectoryFilePanelPage } from '../trajectory-file-panel.page';

const SECOND_FILE = 'Testing-second.jpg';

// The File Repository panel on Document Library. It lists files in a table, not as cards,
// and a file is renamed inline through the row's Select > Edit menu.
export class FileRepositoryPage extends TrajectoryFilePanelPage {
  protected get panel(): Locator {
    return this.page.locator('digital-dos-panel-wrapper').filter({
      has: this.page.locator('.panel-title').filter({ hasText: /^\s*File Repository\s*$/ }),
    });
  }

  protected fileRow(name = 'Testing.jpg'): Locator {
    return this.panel.locator('tbody tr').filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  protected get allFileRows(): Locator {
    return this.panel.locator('tbody tr').filter({ hasNot: this.page.locator('td[colspan]') });
  }

  // The table has no "Completed" status; a row means the file was saved.
  protected async expectFileReady(name = 'Testing.jpg'): Promise<void> {
    await expect(this.fileRow(name)).toHaveCount(1, { timeout: 30000 });
    await expect(this.fileRow(name)).toBeVisible();
  }

  private get nameInput(): Locator {
    return this.panel.locator('tbody tr td:first-child input');
  }

  // This panel words its delete confirmation "No" / "Yes".
  protected get confirmDeleteLabel(): string {
    return 'Yes';
  }

  protected get cancelDeleteLabel(): string {
    return 'No';
  }

  // The panel can already be open when the page loads.
  async expandPanel(): Promise<void> {
    await dismissReleaseNotice(this.page);
    await expect(this.panel).toHaveCount(1, { timeout: 30000 });
    const toggle = this.panel.getByLabel(/^(Expand|Collapse) panel$/);
    await expect(toggle).toBeVisible();
    if ((await toggle.getAttribute('aria-label')) === 'Expand panel') {
      await toggle.click();
    }
    await expect(this.panel.locator('.p-panel-content-container')).toBeVisible();
    await this.panel.locator('input[type="file"]').waitFor({ state: 'attached', timeout: 30000 });
  }

  // There is no separate Schematic transfer in the app, so this is the ordinary upload.
  async uploadToSchematic(): Promise<void> {
    await this.upload();
  }

  // The Select menu's Reject saves straight away, without a confirmation dialog.
  async rejectFile(): Promise<void> {
    await this.ensureFile();
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === '/digital-design-of-service/api/v1/files' &&
          response.request().method() === 'POST',
      ),
      this.chooseAction('Reject'),
    ]);
    expect(response.ok(), `Reject failed with HTTP ${response.status()}`).toBeTruthy();
  }

  async verifyRejected(): Promise<void> {
    await expect(this.fileRow().locator('p-tag')).toHaveText('Rejected', { timeout: 30000 });
  }

  // Clicks the row's Select dropdown and then the given option.
  private async chooseAction(option: 'Reject' | 'Mark Verified'): Promise<void> {
    await this.fileRow().locator('p-button[data-tour="file-actions"] button').click();
    await this.page.getByRole('menuitem', { name: option, exact: true }).click();
  }

  // Mark Verified needs a tag first. On an untagged file the app shows an error instead of
  // saving, so the file keeps its status.
  async markVerifiedWithoutTag(): Promise<void> {
    await this.ensureFile();
    await expect(this.fileRow().getByText('Select tag')).toBeVisible();
    this.statusBefore = (await this.fileRow().locator('p-tag').innerText()).trim();
    await this.chooseAction('Mark Verified');
  }

  private statusBefore = '';

  // The tag list is a multi-select whose options are appended to the page body.
  async selectTag(tag: string): Promise<void> {
    await this.fileRow().locator('p-multiselect').click();
    const option = this.page.getByRole('option', { name: tag, exact: true });
    await option.click();
    await expect(option).toHaveAttribute('aria-selected', 'true');
    await this.page.keyboard.press('Escape');
    await expect(option).toHaveCount(0);
    await expect(this.fileRow().locator('p-multiselect')).toContainText(tag);
  }

  // Mark Verified saves straight away once the file has a tag.
  async markVerified(): Promise<void> {
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === '/digital-design-of-service/api/v1/files' &&
          response.request().method() === 'POST',
      ),
      this.chooseAction('Mark Verified'),
    ]);
    expect(response.ok(), `Mark Verified failed with HTTP ${response.status()}`).toBeTruthy();
  }

  async verifyVerified(): Promise<void> {
    await expect(this.fileRow().locator('p-tag')).toHaveText('Verified', { timeout: 30000 });
  }

  async verifyTagRequiredError(): Promise<void> {
    const message = 'A tag must be assigned before marking as verified.';
    await expect(this.page.getByRole('alert').filter({ hasText: message })).toBeVisible();
    await expect(this.panel).toContainText(message);
    await expect(this.fileRow().locator('p-tag')).toHaveText(this.statusBefore);
    await expect(this.fileRow().locator('p-tag')).not.toHaveText('Verified');
  }

  // Opens the inline name editor of the second file. A file already holding the new name
  // (from an earlier run) would clash, so it is removed first.
  async beginRename(newName: string): Promise<void> {
    await this.deleteNamedFile(`${newName}.jpg`);
    if ((await this.fileRow(SECOND_FILE).count()) === 0) {
      await this.uploadFileAndWait(SECOND_FILE);
    }
    await this.fileRow(SECOND_FILE).locator('p-button[data-tour="file-actions"] button').click();
    await this.page.getByRole('menuitem', { name: 'Edit', exact: true }).click();
    // The editor shows the name without its extension, which the app keeps.
    await expect(this.nameInput).toHaveValue(SECOND_FILE.replace(/\.jpg$/, ''));
  }

  async enterNewName(name: string): Promise<void> {
    await this.nameInput.fill(name);
    await expect(this.nameInput).toHaveValue(name);
  }

  // The new name is saved when the field loses focus.
  async saveNewName(): Promise<void> {
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === '/digital-design-of-service/api/v1/files/rename' &&
          response.request().method() === 'POST',
      ),
      this.nameInput.blur(),
    ]);
    expect(response.ok(), `Rename failed with HTTP ${response.status()}`).toBeTruthy();
    await expect(this.nameInput).toHaveCount(0);
  }
}
