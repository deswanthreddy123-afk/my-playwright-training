import { expect, Locator } from '@playwright/test';
import { DrillingEngineeringSectionPage } from '../Drilling Engineering/drilling-engineering-section.page';

export type BridgingAnswer = 'Yes' | 'No';

// The Bridging Verification table on Engineering & Modeling > Operations. Each row is edited
// in an "Edit Verification" drawer with a Verified Yes/No choice, a Signature and Comments.
export class BridgingVerificationPage extends DrillingEngineeringSectionPage {
  protected get panelTitle(): RegExp {
    return /^\s*Bridging Verification\s*$/;
  }

  private get drawer(): Locator {
    return this.page.locator('.p-drawer').filter({ hasText: 'Edit Verification' });
  }

  async openOperations(): Promise<void> {
    await this.openEngineeringModelingOperations();
  }

  private row(item: string): Locator {
    return this.panel
      .locator('tbody tr')
      .filter({ has: this.page.getByRole('cell', { name: item }) });
  }

  async clickEdit(item: string): Promise<void> {
    const edit = this.row(item).getByTitle('Edit');
    await expect(edit).toBeVisible();
    await edit.click();
    await expect(this.drawer.getByText('Edit Verification', { exact: true })).toBeVisible();
    const escaped = item.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await expect(this.drawer.getByRole('textbox').first()).toHaveValue(new RegExp(escaped));
  }

  async chooseVerified(answer: BridgingAnswer): Promise<void> {
    const radio = this.drawer.getByRole('radio', { name: answer, exact: true });
    // The drawer slides in, so the radio can briefly sit outside the viewport.
    await expect(async () => {
      await radio.check({ force: true, timeout: 3000 });
    }).toPass({ timeout: 15000 });
    await expect(radio).toBeChecked();
  }

  async enterSignature(text: string): Promise<void> {
    const signature = this.drawer.getByPlaceholder('Enter signature');
    await signature.fill(text);
    await expect(signature).toHaveValue(text);
  }

  async save(): Promise<void> {
    await this.drawer.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(this.drawer.getByText('Edit Verification', { exact: true })).toBeHidden({
      timeout: 30000,
    });
  }

  async fillRow(item: string, answer: BridgingAnswer, signature: string): Promise<void> {
    await this.clickEdit(item);
    await this.chooseVerified(answer);
    await this.enterSignature(signature);
    await this.save();
    await this.verifyRow(item, answer, signature);
  }

  async verifyRow(item: string, answer: BridgingAnswer, signature: string): Promise<void> {
    const cells = this.row(item).locator('td');
    await expect(cells.nth(2)).toHaveText(answer, { timeout: 30000 });
    await expect(cells.nth(3)).toHaveText(signature);
  }
}
