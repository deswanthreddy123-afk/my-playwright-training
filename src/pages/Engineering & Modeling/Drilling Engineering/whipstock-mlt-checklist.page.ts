import { YesChecklistPage } from './yes-checklist.page';

export class WhipstockMltChecklistPage extends YesChecklistPage {
  protected get panelTitle(): RegExp {
    return /^\s*Whipstock \/ MLT - Casing \/ Cement \/ Formation \/ Trajectory Surveying\s*$/;
  }
}
