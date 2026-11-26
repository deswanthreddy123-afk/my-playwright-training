import { expect, Locator, Page } from '@playwright/test';

// Every hole-section tab holds its own copy of each panel, but only the selected tab is rendered.
export function holeSectionPanel(page: Page, holeSection: string, title: RegExp): Locator {
  return page
    .getByRole('tabpanel', { name: holeSection, exact: true })
    .locator('digital-dos-panel-wrapper')
    .filter({ has: page.locator('.panel-title').filter({ hasText: title }) });
}

export async function selectHoleSectionTab(page: Page, name: string): Promise<void> {
  const tab = page.getByRole('tab', { name, exact: true });
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
}

// A release notice pinned to the bottom of the page can cover controls near the bottom.
export async function dismissReleaseNotice(page: Page): Promise<void> {
  const notice = page.getByRole('region', { name: 'Latest release update' });
  if (await notice.isVisible()) {
    await notice.getByRole('button', { name: 'Dismiss release update' }).click();
    await expect(notice).toBeHidden();
  }
}
