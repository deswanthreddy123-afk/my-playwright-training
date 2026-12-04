import { SdlFilePanelPage } from './sdl-file-panel.page';

export class SdlRigSurveyPage extends SdlFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Rig Survey\s*$/;
  }
}
