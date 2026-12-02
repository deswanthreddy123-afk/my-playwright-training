import { YesChecklistPage } from './yes-checklist.page';

// The checklist on the Drilling Engineering page, with its own tabs (BHA, T&D, ...).
export class DrillingEngineeringDesChecklistPage extends YesChecklistPage {
  protected get panelTitle(): RegExp {
    return /^\s*DES Verification Checklist\s*$/;
  }
}
