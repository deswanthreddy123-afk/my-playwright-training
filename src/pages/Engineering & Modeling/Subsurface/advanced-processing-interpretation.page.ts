import { SubsurfaceFilePanelPage } from './subsurface-file-panel.page';

export class AdvancedProcessingInterpretationPage extends SubsurfaceFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Advanced Processing\/Interpretation\s*$/;
  }
}
