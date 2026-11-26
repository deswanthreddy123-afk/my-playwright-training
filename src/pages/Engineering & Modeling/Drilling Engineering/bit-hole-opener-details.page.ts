import { MultiUploaderSectionsPage } from './multi-uploader-sections.page';

export const BIT_HOLE_OPENER_SUBSECTIONS = [
  'Bit Details',
  'Offset Bit Run',
  'Sparta Summary',
  'Reamer Design',
] as const;

export class BitHoleOpenerDetailsPage extends MultiUploaderSectionsPage {
  protected get panelTitle(): RegExp {
    return /^\s*Bit & Hole Opener Details\s*$/;
  }

  protected get subsections(): readonly string[] {
    return BIT_HOLE_OPENER_SUBSECTIONS;
  }
}
