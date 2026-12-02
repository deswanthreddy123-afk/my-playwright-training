import { OperationsFilePanelPage } from './operations-file-panel.page';

export class CustomerFileNamingPage extends OperationsFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Customer File Naming\s*$/;
  }
}
