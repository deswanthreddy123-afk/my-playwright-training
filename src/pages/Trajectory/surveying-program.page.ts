import { expect, Locator } from '@playwright/test';
import { LoginPage } from '../login.page';
import { RichTextEditor } from '../rich-text-editor';

export const SURVEYING_PROGRAM_EDITORS = [
  'Survey Tool / Supplier',
  'Frequency / Comments',
] as const;
type SurveyingProgramEditor = (typeof SURVEYING_PROGRAM_EDITORS)[number];
// Field of the surveying-program save request that carries each editor's text.
const SAVE_FIELDS: Record<SurveyingProgramEditor, string> = {
  'Survey Tool / Supplier': 'surveyTool',
  'Frequency / Comments': 'frequency',
};

// The Surveying Program editors live in the "Survey Program" panel on the Trajectory page. The
// Operations page only shows them read-only. Each hole-section tab has its own pair of editors.
export class SurveyingProgramPage extends LoginPage {
  private holeSection = '';
  private readonly editors = new Map<SurveyingProgramEditor, RichTextEditor>();

  private get panel(): Locator {
    return this.page.locator('digital-dos-panel-wrapper').filter({
      has: this.page.locator('.panel-title').filter({ hasText: /^\s*Survey Program\s*$/ }),
    });
  }

  private get tabPanel(): Locator {
    return this.panel.getByRole('tabpanel', { name: this.holeSection, exact: true });
  }

  private field(name: SurveyingProgramEditor): Locator {
    return this.tabPanel.locator('.form-field').filter({
      has: this.page
        .locator('.field-label')
        .filter({ hasText: new RegExp(`^\\s*${name.replace('/', '\\/')}\\s*$`) }),
    });
  }

  // The helper remembers the entered text between steps, so each editor is created once per test.
  editor(name: string): RichTextEditor {
    const known = SURVEYING_PROGRAM_EDITORS.find((candidate) => candidate === name);
    if (!known) {
      throw new Error(
        `Unknown editor "${name}"; expected one of ${SURVEYING_PROGRAM_EDITORS.join(', ')}`,
      );
    }
    let editor = this.editors.get(known);
    if (!editor) {
      editor = new RichTextEditor(
        this.page,
        this.field(known),
        // The label above the editor is plain text, away from the sticky page header.
        this.field(known).locator('.field-label'),
        known,
        {
          path: '/digital-design-of-service/api/v1/operations/surveying-program',
          field: SAVE_FIELDS[known],
        },
      );
      this.editors.set(known, editor);
    }
    return editor;
  }

  async open(): Promise<void> {
    await this.openDesignTrajectory();
    await expect(this.panel).toHaveCount(1, { timeout: 30000 });
  }

  // The hole-section tabs only exist once the panel is expanded.
  async selectHoleSection(name: string): Promise<void> {
    this.holeSection = name;
    const tab = this.panel.getByRole('tab', { name, exact: true });
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    for (const editorName of SURVEYING_PROGRAM_EDITORS) {
      await expect(this.field(editorName).locator('.ql-editor')).toBeVisible({ timeout: 30000 });
    }
  }

  async expandPanel(): Promise<void> {
    // A release notice pinned to the bottom of the page can cover controls near the bottom.
    const notice = this.page.getByRole('region', { name: 'Latest release update' });
    if (await notice.isVisible()) {
      await notice.getByRole('button', { name: 'Dismiss release update' }).click();
      await expect(notice).toBeHidden();
    }
    await this.panel.getByLabel('Expand panel').click();
    await expect(this.panel.locator('.p-panel-content-container')).toBeVisible();
  }

  // Loads the design again so the editors show what was saved, not what is still in the page.
  async reopenPanel(): Promise<void> {
    const holeSection = this.holeSection;
    await this.open();
    await this.expandPanel();
    await this.selectHoleSection(holeSection);
  }
}
