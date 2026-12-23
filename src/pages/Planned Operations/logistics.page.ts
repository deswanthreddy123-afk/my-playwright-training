import { expect, Locator } from '@playwright/test';
import { RichTextEditor } from '../rich-text-editor';
import { PlannedOperationsFilePanelPage } from './planned-operations-file-panel.page';

export class LogisticsPage extends PlannedOperationsFilePanelPage {
  protected get wrapper(): Locator {
    return this.page.locator('digital-dos-panel-wrapper').filter({
      has: this.page.locator('.panel-title').filter({ hasText: /^\s*Logistics\s*$/ }),
    });
  }

  protected get panel(): Locator {
    return this.wrapper;
  }

  protected get uploadName(): string {
    return 'planned-operations-logistics.jpg';
  }

  protected get secondUploadName(): string {
    return 'planned-operations-logistics-second.jpg';
  }

  async expandPanel(): Promise<void> {
    await this.expandWrapper();
    await expect(this.panel.locator('p-togglebutton').filter({ hasText: 'Import' })).toBeVisible({
      timeout: 30000,
    });
  }

  async switchToImport(): Promise<void> {
    const toggle = this.panel.locator('p-togglebutton').filter({ hasText: 'Import' });
    if ((await toggle.getAttribute('aria-pressed')) !== 'true') {
      await toggle.click();
    }
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await this.panel.locator('input[type="file"]').waitFor({ state: 'attached', timeout: 30000 });
  }

  async switchToEditor(): Promise<void> {
    const toggle = this.panel.locator('p-togglebutton').filter({ hasText: 'Editor' });
    if ((await toggle.getAttribute('aria-pressed')) !== 'true') {
      await toggle.click();
    }
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(this.panel.locator('.ql-editor')).toBeVisible({ timeout: 30000 });
  }

  private richEditor?: RichTextEditor;

  get editor(): RichTextEditor {
    this.richEditor ??= new RichTextEditor(
      this.page,
      this.panel.locator('.text-editor-container'),
      this.panel.locator('.logistics-transit-days__label'),
      'Logistics',
    );
    return this.richEditor;
  }

  async reopenPanel(): Promise<void> {
    await this.openPlannedOperations();
    await this.expandPanel();
    await this.switchToEditor();
  }
}
