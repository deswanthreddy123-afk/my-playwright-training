import { OperationsFilePanelPage } from './operations-file-panel.page';

export class RealTimeDeliverablesPage extends OperationsFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Real Time Deliverables\s*$/;
  }
}
