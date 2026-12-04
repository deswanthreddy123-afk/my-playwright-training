import { expect, Locator, Page } from '@playwright/test';
import { TrajectoryFilePanelPage } from '../../trajectory-file-panel.page';
import { DrillingEngineeringSectionPage } from './drilling-engineering-section.page';

export type OperatingWindowValues = {
  units: string;
  min: string;
  max: string;
  driver: string;
};

// The image/PDF uploader at the bottom of the panel, below the table.
class OperatingWindowFiles extends TrajectoryFilePanelPage {
  constructor(
    page: Page,
    private readonly parentPanel: () => Locator,
  ) {
    super(page);
  }

  protected get panel(): Locator {
    return this.parentPanel();
  }

  async waitUntilReady(): Promise<void> {
    await this.panel.locator('input[type="file"]').waitFor({ state: 'attached', timeout: 30000 });
  }

  // There is no separate Schematic transfer in the app, so this is the ordinary upload.
  async uploadToSchematic(): Promise<void> {
    await this.upload();
  }
}

export class OptimumOperatingWindowPage extends DrillingEngineeringSectionPage {
  readonly files = new OperatingWindowFiles(this.page, () => this.panel);

  protected get panelTitle(): RegExp {
    return /^\s*Optimum Operating Window\s*$/;
  }

  // The edit form opens in a side drawer, not a dialog.
  private get drawer(): Locator {
    return this.page.getByRole('complementary').filter({ hasText: 'Edit Operating Window' });
  }

  private row(name: string): Locator {
    return this.panel.locator('tbody tr').filter({
      has: this.page
        .locator('td')
        .first()
        .filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) }),
    });
  }

  async expandPanel(): Promise<void> {
    await super.expandPanel();
    await this.files.waitUntilReady();
  }

  // The table body always has a row, either an entry or the "No operating window entries"
  // message, so this also waits for the saved rows to load.
  private async waitForRows(): Promise<void> {
    const firstRow = this.panel.locator('tbody tr').first();
    await expect(firstRow).toBeVisible({ timeout: 30000 });
    await expect(
      firstRow,
      'The Optimum Operating Window table has no rows to edit',
    ).not.toContainText('No operating window entries');
  }

  async clickEdit(name: string): Promise<void> {
    await this.waitForRows();
    await expect(this.row(name), `No "${name}" row found`).toHaveCount(1);
    await this.row(name).getByRole('button', { name: 'Edit' }).click();
    await expect(this.drawer).toBeVisible();
    await expect(this.drawer.getByRole('textbox').first()).toHaveValue(name);
  }

  // The number fields' placeholder is also on a wrapper element, so target the input itself.
  private get minInput(): Locator {
    return this.drawer.locator('input[placeholder="Min value"]');
  }

  private get maxInput(): Locator {
    return this.drawer.locator('input[placeholder="Max value"]');
  }

  async fillForm(values: OperatingWindowValues): Promise<void> {
    await this.selectUnits(values.units);
    await this.minInput.fill(values.min);
    await this.maxInput.fill(values.max);
    await this.drawer.getByPlaceholder('Enter driver (Optional)').fill(values.driver);
    // The number inputs update their value when they lose focus.
    await this.drawer.getByPlaceholder('Enter driver (Optional)').click();
    await expect(this.minInput).toHaveValue(values.min);
    await expect(this.maxInput).toHaveValue(values.max);
  }

  private async selectUnits(units: string): Promise<void> {
    const select = this.drawer.getByRole('combobox');
    if ((await select.innerText()).trim() === units) return;
    await select.click();
    // The option list is appended to the page body, outside the drawer.
    const listbox = this.page.getByRole('listbox').filter({ visible: true });
    await listbox.getByRole('option', { name: units, exact: true }).click();
    await expect(listbox).toHaveCount(0);
    await expect(select).toHaveText(units);
  }

  async save(): Promise<void> {
    const save = this.drawer.getByRole('button', { name: 'Save', exact: true });
    await expect(save).toBeEnabled();
    await save.click();
    await expect(this.drawer).toHaveCount(0);
  }

  async editRow(name: string, values: OperatingWindowValues): Promise<void> {
    await this.clickEdit(name);
    await this.fillForm(values);
    await this.save();
  }

  // Columns: Operating Window, Units, Min, Max Technical Limit, Driver, Actions.
  async verifyRow(name: string, values: OperatingWindowValues): Promise<void> {
    const cells = this.row(name).locator('td');
    await expect(cells.nth(1)).toHaveText(values.units);
    await expect(cells.nth(2)).toHaveText(values.min);
    await expect(cells.nth(3)).toHaveText(values.max);
    await expect(cells.nth(4)).toHaveText(values.driver);
  }
}
