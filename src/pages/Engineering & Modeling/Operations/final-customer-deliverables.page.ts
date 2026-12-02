import { OperationsFilePanelPage } from './operations-file-panel.page';

export class FinalCustomerDeliverablesPage extends OperationsFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Final Customer Deliverables\s*$/;
  }
}
