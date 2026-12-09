import { expect, Locator } from '@playwright/test';
import { URL } from 'node:url';
import { dismissReleaseNotice } from '../Engineering & Modeling/Drilling Engineering/hole-section';
import { LoginPage } from '../login.page';

// The Well Tier Rank Survey panel on the Well Details page. In edit mode it has fieldsets of
// questions (Halliburton Critical Well Criteria, Drilling Complexity, Service History) whose
// answers are check boxes, with Yes to all / No to all buttons on the first two.
export class WellTierRankSurveyPage extends LoginPage {
  private get panel(): Locator {
    return this.page.locator('digital-dos-panel-wrapper').filter({
      has: this.page.locator('.panel-title').filter({ hasText: /^\s*Well Tier Rank Survey\s*$/ }),
    });
  }

  private fieldset(title: string): Locator {
    return this.panel.locator('p-fieldset').filter({
      has: this.page.locator('legend').filter({ hasText: title }),
    });
  }

  // A question row in a fieldset, found by its text.
  private question(fieldset: string, text: string): Locator {
    return this.fieldset(fieldset)
      .locator('.question-container')
      .filter({ has: this.page.locator('.question-text').filter({ hasText: text }) });
  }

  private option(question: Locator, answer: string): Locator {
    return question.locator('.option-item').filter({
      has: this.page.locator('label').filter({ hasText: new RegExp(`^\\s*${answer}\\s*$`) }),
    });
  }

  private checkboxOf(option: Locator): Locator {
    return option.locator('.p-checkbox');
  }

  async openWellDetails(): Promise<void> {
    await this.openWellDetailsPage();
  }

  // The panel can already be open when the page loads.
  async expandPanel(): Promise<void> {
    await dismissReleaseNotice(this.page);
    await expect(this.panel).toHaveCount(1, { timeout: 30000 });
    const toggle = this.panel.getByLabel(/^(Expand|Collapse) panel$/);
    await expect(toggle).toBeVisible();
    if ((await toggle.getAttribute('aria-label')) === 'Expand panel') {
      await toggle.click();
    }
    await expect(this.panel.locator('.p-panel-content-container')).toBeVisible();
  }

  async clickEdit(): Promise<void> {
    await this.panel.getByRole('button', { name: /Edit$/ }).click();
    await expect(this.panel.getByRole('button', { name: /Save$/ })).toBeVisible();
  }

  // "No to all" sets every row of the fieldset to No.
  async clickNoToAll(fieldset: string): Promise<void> {
    await this.fieldset(fieldset)
      .getByRole('button', { name: /No to all$/ })
      .click();
  }

  async verifyAllNo(fieldset: string): Promise<void> {
    const rows = this.fieldset(fieldset).locator('.question-container');
    const count = await rows.count();
    expect(count, `No questions found under ${fieldset}`).toBeGreaterThan(0);
    for (let index = 0; index < count; index++) {
      const row = rows.nth(index);
      const options = row.locator('.option-item');
      for (let optionIndex = 0; optionIndex < (await options.count()); optionIndex++) {
        const option = options.nth(optionIndex);
        const isNo = ((await option.locator('label').innerText()) ?? '').trim() === 'No';
        await expect(this.checkboxOf(option), `Row ${index + 1} of ${fieldset}`).toHaveAttribute(
          'data-p-checked',
          isNo ? 'true' : 'false',
        );
      }
    }
  }

  // Ticks the answer, unless it is already ticked (clicking a ticked box would clear it).
  async selectAnswer(fieldset: string, questionText: string, answer: string): Promise<void> {
    const option = this.option(this.question(fieldset, questionText), answer);
    await expect(option, `No "${answer}" option for "${questionText}"`).toHaveCount(1);
    const box = this.checkboxOf(option);
    if ((await box.getAttribute('data-p-checked')) !== 'true') {
      await option.locator('label').click();
    }
    await expect(box).toHaveAttribute('data-p-checked', 'true');
  }

  async verifyAnswer(fieldset: string, questionText: string, answer: string): Promise<void> {
    const question = this.question(fieldset, questionText);
    await expect(this.checkboxOf(this.option(question, answer))).toHaveAttribute(
      'data-p-checked',
      'true',
      { timeout: 30000 },
    );
    // A question has a single answer.
    await expect(question.locator('.p-checkbox[data-p-checked="true"]')).toHaveCount(1);
  }

  async save(): Promise<void> {
    const [response] = await Promise.all([
      this.page.waitForResponse(
        (response) =>
          response.request().method() === 'POST' &&
          new URL(response.url()).pathname.startsWith('/digital-design-of-service/api/') &&
          !new URL(response.url()).pathname.endsWith('/editor-lock'),
        { timeout: 30000 },
      ),
      this.panel.getByRole('button', { name: /Save$/ }).click(),
    ]);
    expect(response.ok(), `Saving the survey failed with HTTP ${response.status()}`).toBeTruthy();
    // Back in view mode, the Edit button returns.
    await expect(this.panel.getByRole('button', { name: /Edit$/ })).toBeVisible({ timeout: 30000 });
  }
}
