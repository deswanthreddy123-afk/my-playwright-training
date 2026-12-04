import { SdlFilePanelPage } from './sdl-file-panel.page';

export class SdlCommunicationsProtocolPage extends SdlFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Communications Protocol\s*$/;
  }
}
