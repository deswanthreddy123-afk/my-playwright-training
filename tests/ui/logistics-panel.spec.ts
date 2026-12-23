import { expect, Page, test } from '@playwright/test';
import { URL } from 'node:url';
import { LogisticsPage } from '../../src/pages/Planned Operations/logistics.page';
import { WellPrognosisAndSeismicTrajectoryPage } from '../../src/pages/Planned Operations/well-prognosis-and-seismic-trajectory.page';

class MockLogisticsPage extends LogisticsPage {
  async openPlannedOperations(): Promise<void> {
    await this.page.reload();
  }
}

async function setupLogistics(page: Page): Promise<void> {
  let savedText = 'Previous Logistics text';
  await page.route('https://logistics.test/**', async (route) => {
    const request = route.request();
    const path = new URL(request.url()).pathname;
    if (request.method() === 'POST') {
      if (path === '/digital-design-of-service/api/v1/files') {
        const body = request.postDataJSON() as { TextContent: string };
        savedText = Buffer.from(body.TextContent, 'base64')
          .toString('utf8')
          .replace(/<[^>]*>/g, '');
      }
      await route.fulfill({ json: {} });
      return;
    }
    await route.fulfill({
      contentType: 'text/html; charset=utf-8',
      body: `
        <digital-dos-panel-wrapper>
          <div class="panel-title">Logistics</div>
          <button aria-label="Expand panel" id="expand">Expand</button>
          <section id="content" hidden>
            <label class="logistics-transit-days__label">Transit days</label>
            <p-togglebutton id="import" aria-pressed="false">Import</p-togglebutton>
            <p-togglebutton id="editor-mode" aria-pressed="true">Editor</p-togglebutton>
            <div id="import-content" hidden><input type="file"></div>
            <div id="editor-content" class="text-editor-container">
              <div class="ql-editor" contenteditable="true"></div>
              <button id="translate">Translate</button>
            </div>
          </section>
        </digital-dos-panel-wrapper>
        <script>
          const content = document.querySelector('#content');
          const expand = document.querySelector('#expand');
          const importToggle = document.querySelector('#import');
          const editorToggle = document.querySelector('#editor-mode');
          const editor = document.querySelector('.ql-editor');
          let lastSaved = ${JSON.stringify(savedText)};
          editor.innerText = lastSaved;
          expand.onclick = () => {
            content.hidden = !content.hidden;
            expand.setAttribute('aria-label', content.hidden ? 'Expand panel' : 'Collapse panel');
          };
          function setMode(importing) {
            importToggle.setAttribute('aria-pressed', String(importing));
            editorToggle.setAttribute('aria-pressed', String(!importing));
            document.querySelector('#import-content').hidden = !importing;
            document.querySelector('#editor-content').hidden = importing;
          }
          importToggle.onclick = () => setMode(true);
          editorToggle.onclick = () => setMode(false);
          editor.oninput = () => fetch('/digital-design-of-service/api/v1/editor-lock', { method: 'POST' });
          editor.onblur = () => {
            const text = editor.innerText.trim();
            if (text === lastSaved) return;
            lastSaved = text;
            const encoded = btoa(unescape(encodeURIComponent('<p>' + text + '</p>')));
            fetch('/digital-design-of-service/api/v1/files', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ TextContent: encoded }),
            });
          };
          document.querySelector('#translate').onclick = () => {
            editor.innerText = 'Translated English';
          };
        </script>
      `,
    });
  });
  await page.goto('https://logistics.test/');
}

test('switches Logistics between Import and Editor modes', async ({ page }) => {
  await setupLogistics(page);
  const logistics = new MockLogisticsPage(page);

  await logistics.expandPanel();
  await logistics.switchToImport();
  await expect(page.locator('#import')).toHaveAttribute('aria-pressed', 'true');
  await logistics.switchToEditor();
  await expect(page.locator('.ql-editor')).toBeVisible();
});

test('still expands file-only Planned Operations panels', async ({ page }) => {
  await setupLogistics(page);
  await page.locator('.panel-title').evaluate((title) => {
    title.textContent = 'Well Prognosis and Seismic Trajectory';
  });

  await new WellPrognosisAndSeismicTrajectoryPage(page).expandPanel();

  await expect(page.locator('#expand')).toHaveAttribute('aria-label', 'Collapse panel');
});

test('saves, translates and reloads Logistics editor text', async ({ page }) => {
  await setupLogistics(page);
  const logistics = new MockLogisticsPage(page);
  const text = 'ಪೆದ್ದಿರೆಡ್ಡಿ ದೇಶವಂತ್ ರೆಡ್ಡಿ';

  await logistics.expandPanel();
  await logistics.switchToEditor();
  await logistics.editor.enterText(text);
  await logistics.editor.saveByClickingEmptyArea();
  await logistics.editor.clickTranslate();
  await logistics.editor.verifyTranslated();
  await logistics.reopenPanel();
  await logistics.editor.verifySavedText();
});
