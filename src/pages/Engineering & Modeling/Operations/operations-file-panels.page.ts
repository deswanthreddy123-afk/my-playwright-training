import { Page } from '@playwright/test';
import { DrillingEngineeringFilePanelPage } from '../Drilling Engineering/drilling-engineering-file-panel.page';

export const OPERATIONS_FILE_SECTIONS = [
  'Lessons Learned from Offsets',
  'Best Practice Considered',
  'Recorded Deliverables',
  'Real Time Deliverables',
  'Final Customer Deliverables',
  'Communication Protocol',
  'Customer File Naming',
  'Logging Procedures',
] as const;

// An image/PDF upload panel on Engineering & Modeling > Operations. It has the same hole-section
// tabs and panels as Drilling Engineering, so only the page it opens and the title differ.
class OperationsFilePanel extends DrillingEngineeringFilePanelPage {
  constructor(
    page: Page,
    private readonly title: string,
  ) {
    super(page);
  }

  protected get panelTitle(): RegExp {
    return new RegExp(`^\\s*${this.title}\\s*$`);
  }

  async openOperations(): Promise<void> {
    await this.openEngineeringModelingOperations();
  }
}

// One panel page per section, so each keeps its own tab and file state.
export class OperationsFilePanelsPage {
  private readonly panels = new Map<string, OperationsFilePanel>();

  constructor(private readonly page: Page) {}

  section(name: string): OperationsFilePanel {
    if (!OPERATIONS_FILE_SECTIONS.some((candidate) => candidate === name)) {
      throw new Error(
        `Unknown Operations section "${name}"; expected one of ${OPERATIONS_FILE_SECTIONS.join(', ')}`,
      );
    }
    let panel = this.panels.get(name);
    if (!panel) {
      panel = new OperationsFilePanel(this.page, name);
      this.panels.set(name, panel);
    }
    return panel;
  }
}
