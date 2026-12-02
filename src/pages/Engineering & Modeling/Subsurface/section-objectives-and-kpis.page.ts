import { SectionObjectivesAndKpisPage } from '../Drilling Engineering/section-objectives-and-kpis.page';

// The Subsurface page has the same Section Objectives and KPIs panel as Drilling Engineering.
export class SubsurfaceSectionObjectivesAndKpisPage extends SectionObjectivesAndKpisPage {
  async openSubsurface(): Promise<void> {
    await this.openPage();
  }

  protected async openPage(): Promise<void> {
    await this.openEngineeringModelingSubsurface();
  }
}
