import { OptimumOperatingWindowPage } from '../Drilling Engineering/optimum-operating-window.page';

// The Operations page has the same Optimum Operating Window panel as Drilling Engineering.
export class OperationsOptimumOperatingWindowPage extends OptimumOperatingWindowPage {
  async openOperations(): Promise<void> {
    await this.openEngineeringModelingOperations();
  }
}
