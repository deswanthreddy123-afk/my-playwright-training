import { SubsurfaceFilePanelPage } from './subsurface-file-panel.page';

export class WellTargetsSubsurfaceSummaryPage extends SubsurfaceFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Well Targets Subsurface Summary\s*$/;
  }
}
