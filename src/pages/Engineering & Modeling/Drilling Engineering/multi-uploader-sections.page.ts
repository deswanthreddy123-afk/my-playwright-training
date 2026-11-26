import { expect, Locator, Page } from '@playwright/test';
import { TrajectoryFilePanelPage } from '../../trajectory-file-panel.page';
import { DrillingEngineeringSectionPage } from './drilling-engineering-section.page';

// File operations for one named uploader inside a panel that holds several of them.
export class UploaderSectionPage extends TrajectoryFilePanelPage {
  constructor(
    page: Page,
    private readonly subsection: string,
    private readonly parentPanel: () => Locator,
  ) {
    super(page);
  }

  protected get panel(): Locator {
    return this.parentPanel()
      .locator('.content-editor-container')
      .filter({
        has: this.page.locator('.tab-section-title').filter({
          hasText: new RegExp(`^\\s*${this.subsection}\\s*$`),
        }),
      });
  }

  async waitUntilReady(): Promise<void> {
    await expect(this.panel).toBeVisible({ timeout: 30000 });
    await this.panel.locator('input[type="file"]').waitFor({ state: 'attached', timeout: 30000 });
  }

  // There is no separate Schematic transfer in the app, so this is the ordinary upload.
  async uploadToSchematic(): Promise<void> {
    await this.upload();
  }
}

// A Drilling Engineering panel with several named uploaders, e.g. BHA Tally and BHA Modeling.
export abstract class MultiUploaderSectionsPage extends DrillingEngineeringSectionPage {
  private readonly sections = new Map<string, UploaderSectionPage>();

  protected abstract get subsections(): readonly string[];

  // One page object per sub-section, so each keeps its own file actions.
  section(name: string): UploaderSectionPage {
    if (!this.subsections.includes(name)) {
      throw new Error(`Unknown section "${name}"; expected one of ${this.subsections.join(', ')}`);
    }
    let section = this.sections.get(name);
    if (!section) {
      section = new UploaderSectionPage(this.page, name, () => this.panel);
      this.sections.set(name, section);
    }
    return section;
  }

  async expandPanel(): Promise<void> {
    await super.expandPanel();
    for (const name of this.subsections) {
      await this.section(name).waitUntilReady();
    }
  }
}
