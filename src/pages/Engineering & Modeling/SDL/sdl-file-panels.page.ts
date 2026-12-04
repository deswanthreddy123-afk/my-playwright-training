import { Page } from '@playwright/test';
import { SdlCommunicationsProtocolPage } from './communications-protocol.page';
import { SdlEquipmentConfigurationsPage } from './equipment-configurations.page';
import { SdlLoggingProceduresPage } from './logging-procedures.page';
import { SdlLoggingRequirementPage } from './logging-requirement.page';
import { SdlRadiationCompliancePage } from './radiation-compliance.page';
import { SdlRigSurveyPage } from './rig-survey.page';
import { SdlFilePanelPage } from './sdl-file-panel.page';

// One page class per SDL file section, keyed by the section's title.
const SDL_FILE_PAGES: Record<string, new (page: Page) => SdlFilePanelPage> = {
  'Logging Requirement': SdlLoggingRequirementPage,
  'Logging Procedures': SdlLoggingProceduresPage,
  'Rig Survey': SdlRigSurveyPage,
  'Equipment Configurations': SdlEquipmentConfigurationsPage,
  'Communications Protocol': SdlCommunicationsProtocolPage,
  'Radiation Compliance': SdlRadiationCompliancePage,
};

// Hands out one page per section, so each keeps its own file state.
export class SdlFilePanelsPage {
  private readonly panels = new Map<string, SdlFilePanelPage>();

  constructor(private readonly page: Page) {}

  section(name: string): SdlFilePanelPage {
    const PageClass = SDL_FILE_PAGES[name];
    if (!PageClass) {
      throw new Error(
        `Unknown SDL section "${name}"; expected one of ${Object.keys(SDL_FILE_PAGES).join(', ')}`,
      );
    }
    let panel = this.panels.get(name);
    if (!panel) {
      panel = new PageClass(this.page);
      this.panels.set(name, panel);
    }
    return panel;
  }
}
