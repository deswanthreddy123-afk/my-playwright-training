import { SdlFilePanelPage } from './sdl-file-panel.page';

export class SdlEquipmentConfigurationsPage extends SdlFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Equipment Configurations\s*$/;
  }
}
