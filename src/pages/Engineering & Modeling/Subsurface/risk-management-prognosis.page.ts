import { RiskManagementPrognosisPage } from '../Drilling Engineering/risk-management-prognosis.page';

// The Subsurface page has the same Risk Management + Prognosis panel as Drilling Engineering.
export class SubsurfaceRiskManagementPrognosisPage extends RiskManagementPrognosisPage {
  async openSubsurface(): Promise<void> {
    await this.openEngineeringModelingSubsurface();
  }
}
