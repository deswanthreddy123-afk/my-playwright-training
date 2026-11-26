import { DrillingEngineeringFilePanelPage } from './drilling-engineering-file-panel.page';

export class BestPracticeConsideredPage extends DrillingEngineeringFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Best Practice Considered\s*$/;
  }
}
