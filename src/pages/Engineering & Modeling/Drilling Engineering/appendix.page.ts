import { DrillingEngineeringFilePanelPage } from './drilling-engineering-file-panel.page';

export class AppendixPage extends DrillingEngineeringFilePanelPage {
  protected get panelTitle(): RegExp {
    return /^\s*Appendix\s*$/;
  }
}
