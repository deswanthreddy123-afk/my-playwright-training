import { SubsurfaceFilePanelPage } from './subsurface-file-panel.page';

export class SubsurfaceAppendixPage extends SubsurfaceFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Appendix\s*$/;
  }
}
