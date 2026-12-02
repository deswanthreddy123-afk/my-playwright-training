import { OperationsFilePanelPage } from './operations-file-panel.page';

export class BestPracticeConsideredOperationsPage extends OperationsFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Best Practice Considered\s*$/;
  }
}
