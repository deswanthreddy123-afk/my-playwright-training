import { expect, Locator, test } from '@playwright/test';
import { DrillingEngineeringSectionPage } from './drilling-engineering-section.page';

export type ChecklistTab = { name: string; questions: number };

// A Drilling Engineering panel with Yes / No / N/A questions in several tabs and an Edit / Save pair.
export abstract class YesChecklistPage extends DrillingEngineeringSectionPage {
  private tabs: ChecklistTab[] = [];

  // Button names start with an icon glyph, so match the visible text at the end.
  private get editButton(): Locator {
    return this.panel.getByRole('button', { name: /\bEdit$/ });
  }

  private get saveButton(): Locator {
    return this.panel.getByRole('button', { name: /\bSave$/ });
  }

  private get cancelButton(): Locator {
    return this.panel.getByRole('button', { name: /\bCancel$/ });
  }

  private tabPanel(name: string): Locator {
    return this.panel.getByRole('tabpanel', { name, exact: true });
  }

  // Each question has Yes, No and N/A radios. The Yes radios are found by their label.
  private yesRadios(tabName: string): Locator {
    return this.tabPanel(tabName).getByLabel('Yes', { exact: true });
  }

  private allRadios(tabName: string): Locator {
    return this.tabPanel(tabName).locator('input[type="radio"]');
  }

  async expandPanel(): Promise<void> {
    await super.expandPanel();
    await expect(this.editButton).toBeVisible({ timeout: 30000 });
  }

  async startEditing(): Promise<void> {
    await this.editButton.click();
    await expect(this.saveButton).toBeVisible();
  }

  private async openTab(name: string): Promise<void> {
    const tab = this.panel.getByRole('tab', { name, exact: true });
    // In a narrow window the tab strip scrolls and its Next arrow can cover the last tabs, so
    // send the click straight to the tab instead of clicking the point the arrow covers.
    await tab.dispatchEvent('click');
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    await expect(this.tabPanel(name)).toBeVisible();
  }

  async selectYesInTabs(tabs: ChecklistTab[]): Promise<void> {
    this.tabs = tabs;
    for (const { name, questions } of tabs) {
      await this.openTab(name);
      // Three radios per question: Yes, No and N/A.
      await expect(this.allRadios(name), `Unexpected number of radios in "${name}"`).toHaveCount(
        questions * 3,
      );
      const yes = this.yesRadios(name);
      await expect(yes, `Unexpected number of Yes radios in "${name}"`).toHaveCount(questions);
      for (let i = 0; i < questions; i++) {
        await yes.nth(i).check();
      }
      await this.verifyAllYes({ name, questions }, false);
    }
  }

  // Every question has Yes selected, and nothing else is selected in the tab.
  private async verifyAllYes({ name, questions }: ChecklistTab, readOnly: boolean): Promise<void> {
    await this.openTab(name);
    const yes = this.yesRadios(name);
    await expect(yes).toHaveCount(questions);
    for (let i = 0; i < questions; i++) {
      await expect(yes.nth(i), `Question ${i + 1} in "${name}" is not Yes`).toBeChecked();
    }
    await expect(this.tabPanel(name).locator('input[type="radio"]:checked')).toHaveCount(questions);
    if (readOnly) {
      await expect(this.tabPanel(name).locator('input[type="radio"]:enabled')).toHaveCount(0);
    }
  }

  async save(): Promise<void> {
    if (await this.saveButton.isEnabled()) {
      await this.saveButton.click();
    } else {
      // The app only saves changed answers, so a repeat run of the same answers has nothing to save.
      test.info().annotations.push({
        type: 'save',
        description: 'Save was disabled because every answer was already Yes; edit was cancelled',
      });
      await this.cancelButton.click();
    }
    await expect(this.editButton).toBeVisible({ timeout: 30000 });
    await expect(this.saveButton).toHaveCount(0);
  }

  // Loads the design again so the answers shown are the saved ones.
  async verifySavedAnswers(): Promise<void> {
    expect(this.tabs.length, 'No tabs were filled before verifying').toBeGreaterThan(0);
    const holeSection = this.holeSection;
    await this.openDrillingEngineering();
    await this.selectHoleSection(holeSection);
    await this.expandPanel();

    // Check every tab and report all that lost their answers, not just the first.
    const notSaved: string[] = [];
    for (const tab of this.tabs) {
      await this.openTab(tab.name);
      const saved = await this.tabPanel(tab.name).locator('input[type="radio"]:checked').count();
      if (saved !== tab.questions) {
        notSaved.push(`${tab.name}: ${saved} of ${tab.questions} answers saved as Yes`);
      } else {
        await this.verifyAllYes(tab, true);
      }
    }
    expect(notSaved, 'Yes answers were not kept after Save and reload').toEqual([]);
  }
}
