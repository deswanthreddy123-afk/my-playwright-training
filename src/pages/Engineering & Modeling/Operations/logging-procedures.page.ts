import { OperationsFilePanelPage } from './operations-file-panel.page';

export class LoggingProceduresPage extends OperationsFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Logging Procedures\s*$/;
  }
}
