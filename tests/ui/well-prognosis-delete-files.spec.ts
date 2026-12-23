import { expect, Page, test } from '@playwright/test';
import { FileRepositoryPage } from '../../src/pages/Document Library/file-repository.page';
import { WellPrognosisAndSeismicTrajectoryPage } from '../../src/pages/Planned Operations/well-prognosis-and-seismic-trajectory.page';

async function setupFiles(
  page: Page,
  names: string[],
  status = 200,
  repository = false,
): Promise<string[]> {
  const deleted: string[] = [];
  await page.route('https://well-prognosis.test/**', async (route) => {
    if (route.request().method() === 'POST') {
      const body = route.request().postDataJSON() as { name: string };
      deleted.push(body.name);
      await route.fulfill({ status, json: {} });
      return;
    }
    await route.fulfill({
      contentType: 'text/html',
      body: `
        <digital-dos-panel-wrapper>
          <div class="panel-title">${repository ? 'File Repository' : 'Well Prognosis and Seismic Trajectory'}</div>
          ${repository ? '<table><tbody id="files"></tbody></table>' : '<div id="files"></div>'}
        </digital-dos-panel-wrapper>
        <digital-dos-panel-wrapper>
          <div class="panel-title">Another section</div>
          <div class="file-item" id="unrelated-file">Unrelated file</div>
        </digital-dos-panel-wrapper>
        <div role="alertdialog" hidden>
          <span id="message"></span><button id="confirm">${repository ? 'Yes' : 'Delete'}</button>
        </div>
        <script>
          const names = ${JSON.stringify(names)};
          const repository = ${repository};
          const files = document.querySelector('#files');
          const dialog = document.querySelector('[role=alertdialog]');
          let selected;
          function showEmptyRow() {
            if (repository && !files.children.length) {
              const row = document.createElement('tr');
              row.innerHTML = '<td colspan="5">No files</td>';
              files.append(row);
            }
          }
          for (const name of names) {
            const row = document.createElement(repository ? 'tr' : 'div');
            if (!repository) row.className = 'file-item';
            const container = repository ? document.createElement('td') : row;
            const control = document.createElement('p-button');
            control.setAttribute('aria-label', 'Delete file ' + name);
            const button = document.createElement('button');
            button.textContent = 'Delete file';
            button.onclick = () => {
              selected = { row, name };
              document.querySelector('#message').textContent =
                'Are you sure you want to delete "' + name + '"?';
              dialog.hidden = false;
            };
            control.append(button);
            container.append(control);
            if (repository) row.append(container);
            files.append(row);
          }
          showEmptyRow();
          document.querySelector('#confirm').onclick = async () => {
            const response = await fetch('/digital-design-of-service/api/v1/files/delete', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name: selected.name }),
            });
            if (response.ok) {
              selected.row.remove();
              showEmptyRow();
              dialog.hidden = true;
            }
          };
        </script>
      `,
    });
  });
  await page.goto('https://well-prognosis.test/');
  return deleted;
}

test('deletes every existing file in the Well Prognosis panel', async ({ page }) => {
  const deleted = await setupFiles(page, ['first.pdf', "second's.png"]);

  await new WellPrognosisAndSeismicTrajectoryPage(page).deleteAllFiles();

  expect(deleted).toEqual(['first.pdf', "second's.png"]);
  await expect(page.locator('#files .file-item')).toHaveCount(0);
  await expect(page.locator('#unrelated-file')).toBeVisible();
});

test('does nothing when the Well Prognosis panel has no files', async ({ page }) => {
  const deleted = await setupFiles(page, []);

  await new WellPrognosisAndSeismicTrajectoryPage(page).deleteAllFiles();

  expect(deleted).toEqual([]);
});

test('refuses to delete when the target panel is ambiguous', async ({ page }) => {
  const deleted = await setupFiles(page, ['first.pdf']);
  await page
    .locator('digital-dos-panel-wrapper')
    .first()
    .evaluate((panel) => panel.after(panel.cloneNode(true)));

  await expect(new WellPrognosisAndSeismicTrajectoryPage(page).deleteAllFiles()).rejects.toThrow(
    'Expected exactly one target file section',
  );
  expect(deleted).toEqual([]);
});

test('reports a deletion failure and leaves remaining files alone', async ({ page }) => {
  const deleted = await setupFiles(page, ['first.pdf', 'second.png'], 500);

  await expect(new WellPrognosisAndSeismicTrajectoryPage(page).deleteAllFiles()).rejects.toThrow(
    'Deleting "first.pdf" failed with HTTP 500',
  );
  expect(deleted).toEqual(['first.pdf']);
  await expect(page.locator('#files .file-item')).toHaveCount(2);
});

test('deletes File Repository table rows without touching other panels', async ({ page }) => {
  const deleted = await setupFiles(page, ['first.pdf', 'second.png'], 200, true);

  await new FileRepositoryPage(page).deleteAllFiles();

  expect(deleted).toEqual(['first.pdf', 'second.png']);
  await expect(page.locator('#files tr')).toHaveCount(1);
  await expect(page.locator('#files td[colspan]')).toHaveText('No files');
  await expect(page.locator('#unrelated-file')).toBeVisible();
});

test('does not delete the File Repository empty-table message', async ({ page }) => {
  const deleted = await setupFiles(page, [], 200, true);

  await new FileRepositoryPage(page).deleteAllFiles();

  expect(deleted).toEqual([]);
  await expect(page.locator('#files td[colspan]')).toHaveText('No files');
});
