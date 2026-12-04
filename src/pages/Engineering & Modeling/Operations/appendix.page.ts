import { OperationsFilePanelPage } from './operations-file-panel.page';

export class OperationsAppendixPage extends OperationsFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Appendix\s*$/;
  }
}
