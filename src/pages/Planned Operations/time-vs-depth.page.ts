import { expect, Locator } from '@playwright/test';
import { dismissReleaseNotice } from '../Engineering & Modeling/Drilling Engineering/hole-section';
import { LoginPage } from '../login.page';

export class TimeVsDepthPage extends LoginPage {
  private section = '';
  private rowCountBefore = 0;
  private readonly values = new Map<string, string>();
  private mud = '';
  private temperature = '';
  private hpm = '';
  private intervals: [string, string] = ['', ''];
  private disposableSection = '';
  private disposableMarker = '';
  private originalSections: string[] = [];
  private originalRows: string[] = [];

  private get panel(): Locator {
    return this.page.locator('digital-dos-panel-wrapper').filter({
      has: this.page.locator('.panel-title').filter({ hasText: /^\s*Time vs Depth\s*$/ }),
    });
  }

  private get drawer(): Locator {
    return this.page.getByRole('complementary').filter({ hasText: 'Add Hole Section' });
  }

  private get sectionRows(): Locator {
    return this.panel.locator('tbody tr').filter({
      has: this.page.getByRole('cell', { name: this.section, exact: true }),
    });
  }

  async expandPanel(): Promise<void> {
    await dismissReleaseNotice(this.page);
    await expect(this.panel).toHaveCount(1, { timeout: 30000 });
    const toggle = this.panel.getByLabel(/^(Expand|Collapse) panel$/);
    if ((await toggle.getAttribute('aria-label')) === 'Expand panel') {
      await toggle.click();
    }
    await expect(this.panel.getByRole('button', { name: /Add Row/ })).toBeVisible();
  }

  async openDrawer(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await this.panel.getByRole('button', { name: /Add Row/ }).click();
    await expect(this.drawer).toBeVisible();
  }

  private async selectOption(label: string, option: string, search = false): Promise<void> {
    await this.drawer.getByRole('combobox', { name: label, exact: true }).click();
    const overlay = this.page.locator('.p-select-overlay').filter({ visible: true }).last();
    if (search) await overlay.getByRole('searchbox').fill(option);
    await overlay.getByRole('option', { name: option, exact: true }).click();
  }

  async selectHoleSection(section: string): Promise<void> {
    this.section = section;
    this.rowCountBefore = await this.sectionRows.count();
    await this.selectOption('Select hole section', section, true);
  }

  async fillValues(values: { field: string; value: string }[]): Promise<void> {
    for (const { field, value } of values) {
      const input = this.drawer.getByPlaceholder(field, { exact: true });
      await expect(input, `${field} must be editable for the reference values`).toBeEnabled();
      await input.fill(value);
      this.values.set(field, value);
    }
  }

  async selectDetails(mud: string, temperature: string, hpm: string): Promise<void> {
    await this.selectOption('Select mud type', mud);
    await this.selectOption('Select temperature', temperature);
    await this.selectOption('Select HPM ZSPO', hpm);
    this.mud = mud;
    this.temperature = temperature;
    this.hpm = hpm;
  }

  async selectAllBhas(): Promise<void> {
    const select = this.drawer.locator('p-multiselect#drawer-bhaSummary');
    await select.click();
    const overlay = this.page.locator('.p-multiselect-overlay').filter({ visible: true }).last();
    const all = overlay.locator('.p-multiselect-header input[type="checkbox"]');
    await expect(all).toBeEnabled();
    await all.check();
    await expect(all).toBeChecked();
    await expect(select).not.toContainText('Select BHAs');
    await this.page.keyboard.press('Escape');
  }

  async verifyIntervals(md: string, tvd: string): Promise<void> {
    const intervals = this.drawer.getByPlaceholder('Auto-calculated');
    await expect(intervals).toHaveCount(2);
    await expect(intervals.nth(0)).toBeDisabled();
    await expect(intervals.nth(0)).toHaveValue(md);
    await expect(intervals.nth(1)).toBeDisabled();
    await expect(intervals.nth(1)).toHaveValue(tvd);
    this.intervals = [md, tvd];
  }

  async addHoleSection(): Promise<void> {
    const button = this.drawer.getByRole('button', { name: 'Add', exact: true });
    await expect(button).toBeEnabled();
    await button.click();
    await expect(this.drawer).toBeHidden();
    await expect(this.sectionRows).toHaveCount(this.rowCountBefore + 1);
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
  }

  async verifySavedRow(): Promise<void> {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
    await this.expandPanel();
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await expect(this.sectionRows).toHaveCount(this.rowCountBefore + 1, { timeout: 30000 });
    const row = this.sectionRows.last();
    const columns: [number, string][] = [
      [2, 'Drilling hours'],
      [3, 'Section hours'],
      [4, 'Start MD'],
      [5, 'End MD'],
      [7, 'Start TVD'],
      [8, 'End TVD'],
      [10, 'Days before'],
      [11, 'Days after'],
      [12, 'Casing OD'],
      [13, 'Casing depth MD'],
      [14, 'Casing depth TVD'],
    ];
    for (const [index, field] of columns) {
      const value = this.values.get(field);
      if (value === undefined) throw new Error(`Missing Time vs Depth value: ${field}`);
      await expect
        .poll(async () =>
          Number((await row.locator('td').nth(index).innerText()).replace(/,/g, '')),
        )
        .toBe(Number(value));
    }
    for (const [index, value] of [
      [6, this.intervals[0]],
      [9, this.intervals[1]],
    ] as const) {
      await expect
        .poll(async () =>
          Number((await row.locator('td').nth(index).innerText()).replace(/,/g, '')),
        )
        .toBe(Number(value));
    }
    await expect(row.locator('td').nth(1)).toHaveText('No');
    await expect(row.locator('td').nth(15)).toHaveText(this.mud);
    await expect(row.locator('td').nth(16)).toHaveText(this.temperature);
    await expect(row.locator('td').nth(17)).toHaveText(this.hpm);
    await expect(row.locator('td').nth(18)).toBeEmpty();
    await expect(row.locator('td').nth(19)).not.toBeEmpty();
  }

  private get rows(): Locator {
    return this.panel.locator('tbody tr').filter({ has: this.page.locator('td') });
  }

  private async sectionNames(): Promise<string[]> {
    return (await this.rows.locator('td:first-child').allTextContents())
      .map((text) => text.trim())
      .sort();
  }

  private async rowValues(): Promise<string[]> {
    return (
      await this.rows.evaluateAll((rows) =>
        rows.map((row) =>
          JSON.stringify(Array.from(row.querySelectorAll('td'), (cell) => cell.textContent?.trim())),
        ),
      )
    ).sort();
  }

  private get disposableRows(): Locator {
    return this.rows.filter({
      has: this.page.getByRole('cell', { name: this.disposableSection, exact: true }),
    });
  }

  async unlockDeleteButtons(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    const lockedButton = this.panel.getByTitle('Unlock delete buttons', { exact: true });
    await expect(lockedButton).toBeVisible();
    const buttons = this.rows.locator('button[icon="pi pi-trash"]');
    expect(await buttons.count(), 'Expected at least one hole section').toBeGreaterThan(0);
    for (const button of await buttons.all()) await expect(button).toBeDisabled();
    await lockedButton.click();
  }

  async verifyDeleteButtonsUnlocked(): Promise<void> {
    await expect(this.panel.getByTitle('Lock delete buttons', { exact: true })).toBeVisible();
    const buttons = this.rows.locator('button[icon="pi pi-trash"]');
    expect(await buttons.count(), 'Expected at least one hole section').toBeGreaterThan(0);
    for (const button of await buttons.all()) await expect(button).toBeEnabled();
  }

  async createDisposableHoleSection(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    this.originalSections = await this.sectionNames();
    this.originalRows = await this.rowValues();
    await this.openDrawer();
    await this.drawer.getByRole('combobox', { name: 'Select hole section', exact: true }).click();
    const overlay = this.page.locator('.p-select-overlay').filter({ visible: true }).last();
    const options = overlay.getByRole('option');
    await expect(options.first()).toBeVisible();
    const available = (await options.allTextContents())
      .map((text) => text.trim())
      .find((text) => /^\d+\.\d{3}$/.test(text) && !this.originalSections.includes(text));
    if (!available) throw new Error('No unused hole section is visible for the deletion test');

    this.disposableSection = available;
    this.disposableMarker = String(Date.now());
    await options
      .filter({ hasText: new RegExp(`^\\s*${available.replace('.', '\\.')}\\s*$`) })
      .click();
    await this.drawer.getByRole('switch').check();
    await this.drawer
      .getByPlaceholder('Drilling hours', { exact: true })
      .fill(this.disposableMarker);
    await expect(this.disposableRows).toHaveCount(0);

    const [response] = await Promise.all([
      this.page.waitForResponse(
        (res) =>
          new URL(res.url()).pathname === '/digital-design-of-service/api/v1/well-duration' &&
          res.request().method() === 'POST',
      ),
      this.drawer.getByRole('button', { name: 'Add', exact: true }).click(),
    ]);
    expect(
      response.ok(),
      `Creating the test hole section failed: HTTP ${response.status()}`,
    ).toBeTruthy();
    await expect(this.drawer).toBeHidden();
    await expect(this.disposableRows).toHaveCount(1);
    await expect(this.disposableRows.locator('td').nth(1)).toHaveText('Yes');
    await expect(this.disposableRows.locator('td').nth(2)).toHaveText(this.disposableMarker);
    console.log(
      `Created contingency test section ${available} with marker ${this.disposableMarker}`,
    );
  }

  async deleteDisposableHoleSection(): Promise<void> {
    if (!this.disposableSection || !this.disposableMarker) {
      throw new Error('No test-created hole section is available for deletion');
    }
    await this.verifyDeleteButtonsUnlocked();
    await expect(this.disposableRows).toHaveCount(1);
    await expect(this.disposableRows.locator('td').nth(1)).toHaveText('Yes');
    await expect(this.disposableRows.locator('td').nth(2)).toHaveText(this.disposableMarker);
    await this.disposableRows.getByTitle('Delete', { exact: true }).click();
    const dialog = this.page.getByRole('alertdialog').filter({ visible: true });
    await expect(dialog).toContainText(`delete the "${this.disposableSection}" hole section`);
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (res) =>
          new URL(res.url()).pathname === '/digital-design-of-service/api/v1/well-duration' &&
          res.request().method() === 'DELETE',
      ),
      dialog.getByRole('button', { name: 'Delete', exact: true }).click(),
    ]);
    expect(
      response.ok(),
      `Deleting the test hole section failed: HTTP ${response.status()}`,
    ).toBeTruthy();
    await expect(this.disposableRows).toHaveCount(0);
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
  }

  async verifyDisposableHoleSectionDeleted(): Promise<void> {
    await this.page.reload({ waitUntil: 'domcontentloaded' });
    await this.expandPanel();
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await expect(this.disposableRows).toHaveCount(0);
    expect(await this.sectionNames()).toEqual(this.originalSections);
    expect(await this.rowValues()).toEqual(this.originalRows);
  }
}
