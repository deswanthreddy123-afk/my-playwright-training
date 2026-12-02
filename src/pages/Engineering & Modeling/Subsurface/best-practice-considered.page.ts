import { SubsurfaceFilePanelPage } from './subsurface-file-panel.page';

export class SubsurfaceBestPracticePage extends SubsurfaceFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Best Practice Considered\s*$/;
  }
}
