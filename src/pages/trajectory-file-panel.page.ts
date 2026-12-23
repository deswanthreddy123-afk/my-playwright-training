import { expect, Locator, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { URL } from 'node:url';
import { LoginPage } from './login.page';
import { renameFileDialog } from './rename-file-dialog';

export abstract class TrajectoryFilePanelPage extends LoginPage {
  protected abstract get panel(): Locator;

  // The file the scenarios upload and the second one; a panel that takes a different
  // kind of file (e.g. a PDF) overrides these together with uploadFilePath.
  protected get uploadName(): string {
    return 'Testing.jpg';
  }

  protected get secondUploadName(): string {
    return 'Testing-second.jpg';
  }

  protected get uploadMimeType(): string {
    return 'image/jpeg';
  }

  private get uploadExtension(): string {
    return path.extname(this.uploadName);
  }

  protected fileRow(name = this.uploadName): Locator {
    return this.panel.locator('.file-item').filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  protected get allFileRows(): Locator {
    return this.panel.locator('.file-item');
  }

  // Panels that list files differently (e.g. a table) override this with their own check.
  protected async expectFileReady(name = this.uploadName): Promise<void> {
    await expect(this.fileRow(name).getByText('Completed', { exact: true })).toBeVisible();
  }

  // The delete confirmation's button names; a panel with a differently worded dialog overrides them.
  protected get confirmDeleteLabel(): string {
    return 'Delete';
  }

  protected get cancelDeleteLabel(): string {
    return 'Cancel';
  }

  private get dialog(): Locator {
    return this.page.getByRole('alertdialog').filter({ visible: true });
  }

  async expandPanel(): Promise<void> {
    await this.panel.getByLabel('Expand panel').click();
    await expect(this.panel.locator('.p-panel-content-container')).toBeVisible();
    await this.panel.locator('input[type="file"]').waitFor({ state: 'attached', timeout: 30000 });
  }

  async ensureFile(): Promise<void> {
    if ((await this.fileRow().count()) === 0) {
      await this.upload();
    }
    await this.expectFileReady();
  }

  protected async uploadFileAndWait(name = this.uploadName): Promise<void> {
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === '/digital-design-of-service/api/v1/files' &&
          response.request().method() === 'POST',
      ),
      this.panel.locator('input[type="file"]').setInputFiles({
        name,
        mimeType: this.uploadMimeType,
        buffer: await readFile(this.uploadFilePath),
      }),
    ]);
    expect(response.ok(), `Upload failed with HTTP ${response.status()}`).toBeTruthy();
    await this.expectFileReady(name);
  }

  async upload(): Promise<void> {
    await this.deleteFile();
    await this.uploadFileAndWait();
  }

  async uploadSecond(): Promise<void> {
    await this.ensureFile();
    await this.deleteNamedFile(this.secondUploadName);
    await this.uploadFileAndWait(this.secondUploadName);
    await expect(this.fileRow()).toHaveCount(1);
    await expect(this.fileRow(this.secondUploadName)).toHaveCount(1);
  }

  protected async deleteNamedFile(name: string): Promise<void> {
    const row = this.fileRow(name);
    if ((await row.count()) === 0) return;

    await row.locator(`p-button[aria-label="Delete file ${name}"] button`).click();
    await expect(this.dialog).toContainText(`Are you sure you want to delete "${name}"?`);
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === '/digital-design-of-service/api/v1/files/delete' &&
          response.request().method() === 'POST',
      ),
      this.dialog.getByRole('button', { name: this.confirmDeleteLabel, exact: true }).click(),
    ]);
    expect(response.ok(), `Delete failed with HTTP ${response.status()}`).toBeTruthy();
    await expect(row).toHaveCount(0);
    await expect(this.dialog).toHaveCount(0);
  }

  async deleteFile(): Promise<void> {
    await this.deleteNamedFile(this.uploadName);
  }

  async deleteAllFiles(): Promise<void> {
    await expect(this.panel, 'Expected exactly one target file section').toHaveCount(1);
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    const rows = this.allFileRows;

    while (true) {
      const count = await rows.count();
      if (count === 0) break;
      const deleteControl = rows.first().locator('p-button[aria-label^="Delete file "]');
      const label = await deleteControl.getAttribute('aria-label');
      if (!label || label === 'Delete file ') {
        throw new Error('Cannot determine the name of the file to delete');
      }
      const name = label.slice('Delete file '.length);
      await deleteControl.locator('button').click();
      await expect(this.dialog).toContainText(`Are you sure you want to delete "${name}"?`);
      const [response] = await Promise.all([
        this.page.waitForResponse(
          (response) =>
            new URL(response.url()).pathname === '/digital-design-of-service/api/v1/files/delete' &&
            response.request().method() === 'POST',
        ),
        this.dialog.getByRole('button', { name: this.confirmDeleteLabel, exact: true }).click(),
      ]);
      expect(
        response.ok(),
        `Deleting "${name}" failed with HTTP ${response.status()}`,
      ).toBeTruthy();
      await expect(this.dialog).toHaveCount(0);
      await expect(rows).toHaveCount(count - 1);
    }

    await expect(rows).toHaveCount(0);
  }

  async cancelDelete(): Promise<void> {
    await this.ensureFile();
    await this.fileRow()
      .locator(`p-button[aria-label="Delete file ${this.uploadName}"] button`)
      .click();
    await expect(this.dialog).toContainText(
      `Are you sure you want to delete "${this.uploadName}"?`,
    );
    await this.dialog.getByRole('button', { name: this.cancelDeleteLabel, exact: true }).click();
    await expect(this.dialog).toHaveCount(0);
    await this.expectFileReady();
  }

  async confirmDelete(): Promise<void> {
    await this.ensureFile();
    await this.deleteFile();
  }

  // Renames the second file. A file already holding the new name (from an earlier run)
  // would clash, so it is removed first.
  async beginRename(newName: string): Promise<void> {
    await this.deleteNamedFile(`${newName}${this.uploadExtension}`);
    if ((await this.fileRow(this.secondUploadName).count()) === 0) {
      await this.uploadFileAndWait(this.secondUploadName);
    }
    await this.fileRow(this.secondUploadName)
      .locator(`p-button[aria-label="Rename file ${this.secondUploadName}"] button`)
      .click();
    await expect(
      renameFileDialog(this.page).getByText('Rename File', { exact: true }),
    ).toBeVisible();
  }

  async verifyRenamed(newName: string): Promise<void> {
    await expect(this.fileRow(`${newName}${this.uploadExtension}`)).toHaveCount(1, {
      timeout: 30000,
    });
    await this.expectFileReady(`${newName}${this.uploadExtension}`);
    await expect(this.fileRow(this.secondUploadName)).toHaveCount(0);
  }

  async downloadFile(): Promise<string> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.fileRow()
        .locator(`p-button[aria-label="Download file ${this.uploadName}"] button`)
        .click(),
    ]);
    expect(await download.failure()).toBeNull();
    expect(download.suggestedFilename()).toBe(this.uploadName);
    const savePath = test.info().outputPath(download.suggestedFilename());
    await download.saveAs(savePath);
    expect(await readFile(savePath)).toEqual(await readFile(this.uploadFilePath));
    return savePath;
  }

  async beginOverwrite(): Promise<void> {
    await this.ensureFile();
    await this.panel.locator('input[type="file"]').setInputFiles(this.uploadFilePath);
    await expect(this.dialog).toContainText(`The file "${this.uploadName}" already exists.`);
    await expect(this.dialog.getByRole('button', { name: 'Overwrite', exact: true })).toBeVisible();
  }

  async cancelOverwrite(): Promise<void> {
    await this.dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(this.dialog).toHaveCount(0);
    await expect(this.fileRow()).toHaveCount(1);
    await this.expectFileReady();
  }

  async overwrite(): Promise<void> {
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === '/digital-design-of-service/api/v1/files' &&
          response.request().method() === 'POST',
      ),
      this.dialog.getByRole('button', { name: 'Overwrite', exact: true }).click(),
    ]);
    expect(response.ok(), `Overwrite failed with HTTP ${response.status()}`).toBeTruthy();
    await expect(this.dialog).toHaveCount(0);
    await expect(this.fileRow()).toHaveCount(1);
    await this.expectFileReady();
  }
}
