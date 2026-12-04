import { Page } from '@playwright/test';
import { OperationsFilePanelPage } from './operations-file-panel.page';
import { BestPracticeConsideredOperationsPage } from './best-practice-considered.page';
import { CommunicationProtocolPage } from './communication-protocol.page';
import { CustomerFileNamingPage } from './customer-file-naming.page';
import { FinalCustomerDeliverablesPage } from './final-customer-deliverables.page';
import { OperationsLessonsLearnedPage } from './lessons-learned-from-offsets.page';
import { LoggingProceduresPage } from './logging-procedures.page';
import { RealTimeDeliverablesPage } from './real-time-deliverables.page';
import { RecordedDeliverablesPage } from './recorded-deliverables.page';
import { OperationsAppendixPage } from './appendix.page';

// One page class per Operations file section, keyed by the section's title.
const OPERATIONS_FILE_PAGES: Record<string, new (page: Page) => OperationsFilePanelPage> = {
  'Lessons Learned from Offsets': OperationsLessonsLearnedPage,
  'Best Practice Considered': BestPracticeConsideredOperationsPage,
  'Recorded Deliverables': RecordedDeliverablesPage,
  'Real Time Deliverables': RealTimeDeliverablesPage,
  'Final Customer Deliverables': FinalCustomerDeliverablesPage,
  'Communication Protocol': CommunicationProtocolPage,
  'Customer File Naming': CustomerFileNamingPage,
  'Logging Procedures': LoggingProceduresPage,
  Appendix: OperationsAppendixPage,
};

// Hands out one page per section, so each keeps its own tab and file state.
export class OperationsFilePanelsPage {
  private readonly panels = new Map<string, OperationsFilePanelPage>();

  constructor(private readonly page: Page) {}

  section(name: string): OperationsFilePanelPage {
    const PageClass = OPERATIONS_FILE_PAGES[name];
    if (!PageClass) {
      throw new Error(
        `Unknown Operations section "${name}"; expected one of ${Object.keys(OPERATIONS_FILE_PAGES).join(', ')}`,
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
