import { OperationsFilePanelPage } from './operations-file-panel.page';

export class CommunicationProtocolPage extends OperationsFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Communication Protocol\s*$/;
  }
}
