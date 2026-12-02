import { SubsurfaceFilePanelPage } from './subsurface-file-panel.page';

export class GeosteeringPreJobPlanningPage extends SubsurfaceFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Geosteering Pre-Job Planning\s*$/;
  }
}
