import { Page } from '@playwright/test';
import { DrillingEngineeringFilePanelPage } from '../Drilling Engineering/drilling-engineering-file-panel.page';

// An image/PDF upload panel on Engineering & Modeling > Operations. It has the same hole-section
// tabs and panels as Drilling Engineering, so only the page it opens and the title differ.
export abstract class OperationsFilePanelPage extends DrillingEngineeringFilePanelPage {
  constructor(page: Page) {
    super(page);
  }

  async openOperations(): Promise<void> {
    await this.openEngineeringModelingOperations();
  }
}
