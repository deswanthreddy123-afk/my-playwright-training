import { OperationsFilePanelPage } from './operations-file-panel.page';

export class OperationsLessonsLearnedPage extends OperationsFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Lessons Learned from Offsets\s*$/;
  }
}
