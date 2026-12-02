import { DrillingEngineeringFilePanelPage } from './drilling-engineering-file-panel.page';

export class WhipstockOverviewPage extends DrillingEngineeringFilePanelPage {
  // Exact match, so the "Whipstock / MLT - Casing / ..." section below it is not matched.
  protected get panelTitle(): RegExp {
    return /^\s*Whipstock Overview\s*$/;
  }
}
