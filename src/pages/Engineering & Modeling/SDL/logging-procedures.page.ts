import { SdlFilePanelPage } from './sdl-file-panel.page';

export class SdlLoggingProceduresPage extends SdlFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Logging Procedures\s*$/;
  }
}
