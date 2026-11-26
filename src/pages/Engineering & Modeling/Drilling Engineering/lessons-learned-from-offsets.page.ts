import { DrillingEngineeringFilePanelPage } from './drilling-engineering-file-panel.page';

export class LessonsLearnedFromOffsetsPage extends DrillingEngineeringFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Lessons Learned from Offsets\s*$/;
  }
}
