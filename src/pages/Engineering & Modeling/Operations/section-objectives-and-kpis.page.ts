import { SectionObjectivesAndKpisPage } from '../Drilling Engineering/section-objectives-and-kpis.page';

// The Operations page has the same Section Objectives and KPIs panel as Drilling Engineering.
export class OperationsSectionObjectivesAndKpisPage extends SectionObjectivesAndKpisPage {
  async openOperations(): Promise<void> {
    await this.openPage();
  }

  protected async openPage(): Promise<void> {
    await this.openEngineeringModelingOperations();
  }
}
