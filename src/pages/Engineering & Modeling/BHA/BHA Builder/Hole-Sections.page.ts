import { Download, expect, Locator } from '@playwright/test';
import { stat } from 'node:fs/promises';
import { LoginPage } from '../../../login.page';

export class BhaBuilderPage extends LoginPage {
  private components: string[] = [];
  private expectedComponentNames: string[] = [];
  private bitComponentName = '';
  private excelDownload?: Download;

  private get createCaseDialog(): Locator {
    return this.page.getByRole('dialog').filter({ hasText: 'Create New Case' });
  }

  private get addComponentDialog(): Locator {
    return this.page.getByRole('dialog').filter({ hasText: 'Add Component - Catalog' });
  }

  async openBhaBuilder(): Promise<void> {
    await this.openDesignTrajectory();
    const url = new URL(this.page.url());
    url.pathname = '/digital-design-of-service/engineering-modeling/bha-builder';
    await this.page.goto(url.href, { waitUntil: 'domcontentloaded' });
    await expect(this.page).toHaveURL(/\/engineering-modeling\/bha-builder\/?/);
    await expect(this.page.locator('.design-name-value')).toHaveText('Deswanth Design1', {
      timeout: 30000,
    });
  }

  async openCreateCaseDialog(): Promise<void> {
    await this.page.getByRole('button', { name: /Create New Case/ }).click();
    await expect(this.createCaseDialog).toBeVisible();
    await expect(this.createCaseDialog.getByPlaceholder('Enter case name')).toBeVisible();
  }

  async enterCaseName(name: string): Promise<void> {
    await this.createCaseDialog.getByPlaceholder('Enter case name').fill(name);
    await expect(
      this.createCaseDialog.getByRole('button', { name: 'Create', exact: true }),
    ).toBeEnabled();
  }

  async createCase(): Promise<void> {
    await this.createCaseDialog.getByRole('button', { name: 'Create', exact: true }).click();
    await expect(this.createCaseDialog).toBeHidden();
  }

  async verifyCaseVisible(name: string): Promise<void> {
    await expect(this.page.getByText(name, { exact: true }).last()).toBeVisible({ timeout: 15000 });
  }

  private caseCard(name: string): Locator {
    return this.page
      .locator('p-panel.config-card')
      .filter({ has: this.page.getByText(name, { exact: true }) });
  }

  async open28InchSection(): Promise<void> {
    await this.page.getByRole('tab', { name: '28.000 (in) Section', exact: true }).click();
  }

  async selectCaseType(name: string, type: string): Promise<void> {
    const card = this.caseCard(name);
    await expect(card).toHaveCount(1, { timeout: 30000 });
    const caseType = card.locator('p-select.case-status-dropdown').getByRole('combobox');
    await caseType.click();
    await this.page
      .getByRole('listbox')
      .filter({ visible: true })
      .getByRole('option', {
        name: type,
        exact: true,
      })
      .click();
    await expect(caseType).toHaveText(type);
  }

  async verifyCaseType(name: string, type: string): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await this.page.reload({ waitUntil: 'domcontentloaded' });
    await this.open28InchSection();
    const card = this.caseCard(name);
    await expect(card).toHaveCount(1, { timeout: 30000 });
    await expect(card.locator('p-select.case-status-dropdown').getByRole('combobox')).toHaveText(
      type,
      { timeout: 30000 },
    );
  }

  async copyCase(name: string, copyName: string): Promise<void> {
    const source = this.caseCard(name);
    await expect(source).toHaveCount(1, { timeout: 30000 });
    await expect(this.caseCard(copyName), `Case "${copyName}" already exists`).toHaveCount(0);
    await source.getByRole('button', { name: 'content_copy', exact: true }).click();

    const dialog = this.page.getByRole('dialog', { name: 'Copy Case' });
    await dialog.getByPlaceholder('Enter case name').fill(copyName);
    const copyButton = dialog.getByRole('button', { name: 'Copy', exact: true });
    await expect(copyButton).toBeEnabled();
    await copyButton.click();
    await expect(dialog).toBeHidden();
  }

  async verifyCopiedCase(name: string): Promise<void> {
    await this.open28InchSection();
    await expect(this.caseCard(name)).toHaveCount(1, { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await this.page.reload({ waitUntil: 'domcontentloaded' });
    await this.open28InchSection();
    await expect(this.caseCard(name)).toHaveCount(1, { timeout: 30000 });
  }

  async downloadCaseExcel(name: string): Promise<void> {
    const card = this.caseCard(name);
    await expect(card).toHaveCount(1, { timeout: 30000 });
    const [download] = await Promise.all([
      this.page.waitForEvent('download', { timeout: 60000 }),
      card.getByRole('button', { name: 'download', exact: true }).click(),
    ]);
    this.excelDownload = download;
  }

  async verifyCaseExcelDownload(): Promise<void> {
    if (!this.excelDownload) throw new Error('No case Excel download was started');
    expect(await this.excelDownload.failure()).toBeNull();
    expect(this.excelDownload.suggestedFilename()).toMatch(/\.xlsx?$/i);
    const downloadPath = await this.excelDownload.path();
    expect((await stat(downloadPath)).size).toBeGreaterThan(0);
  }

  async loadCase(name: string): Promise<void> {
    const caseCard = this.caseCard(name);
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    const bitSection = this.page.getByRole('tab', { name: '28.000 (in) Section', exact: true });
    if ((await caseCard.count()) === 0 && (await bitSection.count()) === 1) {
      await bitSection.click();
    }
    await expect(caseCard).toHaveCount(1, { timeout: 30000 });
    await caseCard.getByRole('button', { name: 'Load', exact: true }).click();
    await expect(this.page).toHaveURL(/caseid=/);
    await expect(this.page.locator('bha-builder-bha-components')).toBeVisible({ timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
  }

  private get componentNames(): Locator {
    return this.page.locator('bha-builder-bha-components tr.table-row .component-name');
  }

  private async openCatalogBelowLastComponent(): Promise<void> {
    const lastRow = this.page.locator('bha-builder-bha-components tr.table-row').last();
    await expect(lastRow).toBeVisible();
    await lastRow.hover();
    await this.page
      .locator('bha-builder-bha-components .divider-wrapper.visible')
      .getByTitle('Add component below', { exact: true })
      .click();
    await expect(this.addComponentDialog).toBeVisible();
  }

  async addComponents(components: string[]): Promise<void> {
    if (components.length === 0 || components.some((component) => !component.trim())) {
      throw new Error('BHA component names must not be empty');
    }
    this.components = components;
    const expectedNames = components.map((component) => `MWD ${component}`);
    const existing = (await this.componentNames.allTextContents()).map((name) => name.trim());
    expect(
      existing.slice(0, components.length),
      'Existing components must match the beginning of the requested sequence',
    ).toEqual(expectedNames.slice(0, existing.length));
    this.expectedComponentNames = existing.length > components.length ? existing : expectedNames;

    for (let index = existing.length; index < components.length; index++) {
      const component = components[index];
      if (index === 0) {
        await this.page.getByRole('button', { name: /Add Component/ }).click();
      } else {
        await this.openCatalogBelowLastComponent();
      }
      const dialog = this.addComponentDialog;
      await expect(dialog).toBeVisible();
      await dialog.getByPlaceholder('Search Tools').fill(component);

      const option = dialog.getByRole('option', { name: component, exact: true });
      await expect(option, `BHA catalog does not contain "${component}"`).toBeVisible({
        timeout: 15000,
      });
      if ((await option.getAttribute('aria-selected')) !== 'true') {
        await option.click();
      }
      await expect(option).toHaveAttribute('aria-selected', 'true');

      const applyButton = dialog.getByRole('button', { name: 'Apply', exact: true });
      await expect(applyButton).toBeEnabled();
      await applyButton.click();
      await expect(dialog).toBeHidden();
      await expect(this.componentNames).toHaveText(expectedNames.slice(0, index + 1), {
        timeout: 30000,
      });
    }
  }

  async verifyComponents(): Promise<void> {
    if (this.components.length === 0) throw new Error('No BHA components were specified');
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await this.page.reload({ waitUntil: 'domcontentloaded' });
    await expect(this.componentNames).toHaveText(this.expectedComponentNames, { timeout: 30000 });
  }

  async add28InchBit(): Promise<void> {
    const existing = (await this.componentNames.allTextContents()).map((name) => name.trim());
    expect(existing.length, 'Expected existing MWD components in the Sensor case').toBeGreaterThan(
      0,
    );
    expect(existing[existing.length - 1], 'The last component must be an MWD').toMatch(/^MWD /);
    await this.openCatalogBelowLastComponent();

    const dialog = this.addComponentDialog;
    await dialog.getByRole('combobox', { name: 'MWD', exact: true }).click();
    await this.page
      .getByRole('listbox')
      .filter({ visible: true })
      .last()
      .getByRole('option', { name: 'Bit', exact: true })
      .click();

    for (const [column, value] of [
      ['Type', 'Bit'],
      ['Bit Size', '28"'],
      ['IADC Code', '345W'],
      ['Model', 'EBXT12R'],
      ['Manufacturer', 'HALLIBURTON'],
    ]) {
      const option = dialog
        .locator('.catalog-column')
        .filter({ has: this.page.getByRole('heading', { name: column, exact: true }) })
        .getByRole('option', { name: value, exact: true });
      await expect(option).toBeVisible({ timeout: 15000 });
      if ((await option.getAttribute('aria-selected')) !== 'true') await option.click();
      await expect(option).toHaveAttribute('aria-selected', 'true');
    }

    const apply = dialog.getByRole('button', { name: 'Apply', exact: true });
    await expect(apply).toBeEnabled();
    await apply.click();
    await expect(dialog).toBeHidden();
    await expect(this.componentNames).toHaveCount(existing.length + 1, { timeout: 30000 });
    this.bitComponentName = (await this.componentNames.last().innerText()).trim();
    expect(this.bitComponentName).toMatch(/bit/i);
    this.expectedComponentNames = [...existing, this.bitComponentName];
    await expect(this.componentNames).toHaveText(this.expectedComponentNames);
    await expect(this.page.locator('bha-builder-bha-components tr.table-row').last()).toContainText(
      '28',
    );
  }

  async verify28InchBit(): Promise<void> {
    if (!this.bitComponentName) throw new Error('No 28-inch bit was added');
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await this.page.reload({ waitUntil: 'domcontentloaded' });
    await expect(this.componentNames).toHaveText(this.expectedComponentNames, { timeout: 30000 });
    await expect(this.page.locator('bha-builder-bha-components tr.table-row').last()).toContainText(
      '28',
    );
  }
}
