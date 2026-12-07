import { expect, Locator } from '@playwright/test';
import { dismissReleaseNotice } from '../Engineering & Modeling/Drilling Engineering/hole-section';
import { RichTextEditor } from '../rich-text-editor';
import { TrajectoryFilePanelPage } from '../trajectory-file-panel.page';

// The Meeting Notes panel on the Well Details page. It has an Import / Editor toggle and
// opens in Editor mode; the file uploader is in Import mode, which is what these actions use.
export class MeetingNotesPage extends TrajectoryFilePanelPage {
  protected get panel(): Locator {
    return this.page.locator('digital-dos-panel-wrapper').filter({
      has: this.page.locator('.panel-title').filter({ hasText: /^\s*Meeting Notes\s*$/ }),
    });
  }

  async openWellDetails(): Promise<void> {
    await this.openWellDetailsPage();
  }

  async expandPanel(): Promise<void> {
    await dismissReleaseNotice(this.page);
    await expect(this.panel).toHaveCount(1, { timeout: 30000 });
    await this.panel.getByLabel('Expand panel').click();
    await expect(this.panel.locator('.p-panel-content-container')).toBeVisible();
  }

  async switchToImport(): Promise<void> {
    const importToggle = this.panel.locator('p-togglebutton').filter({ hasText: 'Import' });
    await importToggle.click();
    await expect(importToggle).toHaveAttribute('aria-pressed', 'true');
    await this.panel.locator('input[type="file"]').waitFor({ state: 'attached', timeout: 30000 });
  }

  async switchToEditor(): Promise<void> {
    const editorToggle = this.panel.locator('p-togglebutton').filter({ hasText: 'Editor' });
    if ((await editorToggle.getAttribute('aria-pressed')) !== 'true') {
      await editorToggle.click();
    }
    await expect(editorToggle).toHaveAttribute('aria-pressed', 'true');
    await expect(this.panel.locator('.ql-editor')).toBeVisible({ timeout: 30000 });
  }

  private richEditor?: RichTextEditor;

  // The helper remembers the entered text between steps, so it is created once per test.
  get editor(): RichTextEditor {
    this.richEditor ??= new RichTextEditor(
      this.page,
      this.panel.locator('.text-editor-container'),
      // The "Meeting Actions" heading below the editor is plain text, with no controls.
      this.panel.getByText('Meeting Actions', { exact: true }),
      'Meeting Notes',
    );
    return this.richEditor;
  }

  // Loads the design again so the editor shows what was saved, not what is still in the page.
  async reopenPanel(): Promise<void> {
    await this.openWellDetails();
    await this.expandPanel();
    await this.switchToEditor();
  }

  // There is no separate Schematic transfer in the app, so this is the ordinary upload.
  async uploadToSchematic(): Promise<void> {
    await this.upload();
  }
}
