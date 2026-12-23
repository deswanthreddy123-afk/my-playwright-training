import { Locator } from '@playwright/test';
import { PlannedOperationsFilePanelPage } from './planned-operations-file-panel.page';

type Subsection = 'Well Objectives' | 'Well KPI';

export class WellObjectivesAndKpisPage extends PlannedOperationsFilePanelPage {
  private subsection?: Subsection;

  protected get wrapper(): Locator {
    return this.page.locator('digital-dos-panel-wrapper').filter({
      has: this.page.locator('.panel-title').filter({
        hasText: /^\s*Well Objectives and KPIs\s*$/,
      }),
    });
  }

  protected get panel(): Locator {
    if (!this.subsection) {
      throw new Error('Select a Well Objectives and KPIs subsection first');
    }
    const selector =
      this.subsection === 'Well Objectives' ? '.well-objectives-section' : '.well-kpis-section';
    return this.wrapper.locator(selector);
  }

  protected get uploadName(): string {
    return this.subsection === 'Well Objectives'
      ? 'planned-operations-objectives.jpg'
      : 'planned-operations-kpi.jpg';
  }

  protected get secondUploadName(): string {
    return this.subsection === 'Well Objectives'
      ? 'planned-operations-objectives-second.jpg'
      : 'planned-operations-kpi-second.jpg';
  }

  async expandSubsection(name: string): Promise<void> {
    if (name !== 'Well Objectives' && name !== 'Well KPI') {
      throw new Error(`Unknown subsection "${name}"; expected "Well Objectives" or "Well KPI"`);
    }
    this.subsection = name;
    await this.expandPanel();
  }
}
