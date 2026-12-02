import { SubsurfaceFilePanelPage } from './subsurface-file-panel.page';

export class SubsurfaceLessonsLearnedPage extends SubsurfaceFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Lessons Learned from Offsets\s*$/;
  }
}
