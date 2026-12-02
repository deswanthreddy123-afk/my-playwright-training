import { DrillingEngineeringFilePanelPage } from '../Drilling Engineering/drilling-engineering-file-panel.page';

// A file-upload panel on Engineering & Modeling > Subsurface. It has the same hole-section tabs
// and panels as Drilling Engineering, so only the page it opens differs.
export abstract class SubsurfaceFilePanelPage extends DrillingEngineeringFilePanelPage {
  async openSubsurface(): Promise<void> {
    await this.openEngineeringModelingSubsurface();
  }
}
