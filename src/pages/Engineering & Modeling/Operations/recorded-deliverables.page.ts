import { OperationsFilePanelPage } from './operations-file-panel.page';

export class RecordedDeliverablesPage extends OperationsFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Recorded Deliverables\s*$/;
  }
}
