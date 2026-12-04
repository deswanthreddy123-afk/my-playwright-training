import { SdlFilePanelPage } from './sdl-file-panel.page';

export class SdlLoggingRequirementPage extends SdlFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Logging Requirement\s*$/;
  }
}
