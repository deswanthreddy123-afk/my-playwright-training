import { SdlFilePanelPage } from './sdl-file-panel.page';

export class SdlRadiationCompliancePage extends SdlFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Radiation Compliance\s*$/;
  }
}
