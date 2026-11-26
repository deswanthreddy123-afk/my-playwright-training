import { MultiUploaderSectionsPage } from './multi-uploader-sections.page';

export const BHA_SUBSECTIONS = ['BHA Tally', 'Steering Requirements', 'BHA Modeling'] as const;

export class BhaPage extends MultiUploaderSectionsPage {
  protected get panelTitle(): RegExp {
    return /^\s*BHA\s*$/;
  }

  protected get subsections(): readonly string[] {
    return BHA_SUBSECTIONS;
  }
}
