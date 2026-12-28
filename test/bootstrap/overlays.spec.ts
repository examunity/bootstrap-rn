// Compares the size of overlays that are rendered in the PortalHost with the
// size of the overlays that are created by the JavaScript of Bootstrap.
import fs from 'fs';
import { expect, test, type Page } from '@playwright/test';
import { bundlePath } from './globalSetup';
import { LONG_TEXT } from './helpers';
import type { PageApi } from './page';

declare const window: { api: PageApi };

const OVERLAY = '[role="tooltip"]';
const TITLE = 'Popover title';

const stylesheet = fs.readFileSync(
  require.resolve('bootstrap/dist/css/bootstrap.css'),
  'utf8',
);

const attributes = {
  popover: `data-bs-toggle="popover" data-bs-title="${TITLE}" data-bs-content="${LONG_TEXT}"`,
  tooltip: `data-bs-toggle="tooltip" data-bs-trigger="click" data-bs-title="${LONG_TEXT}"`,
};

const openBootstrap = async (page: Page, type: 'popover' | 'tooltip') => {
  await page.setContent(
    `<!DOCTYPE html><html><head><style>${stylesheet}</style></head><body><button type="button" class="btn btn-primary" data-testid="toggle" ${attributes[type]}>Toggle</button></body></html>`,
  );
  await page.addScriptTag({
    path: require.resolve('bootstrap/dist/js/bootstrap.bundle.js'),
  });
  await page.evaluate((name) => {
    const { bootstrap } = window as unknown as {
      bootstrap: Record<string, new (element: Element | null) => unknown>;
    };

    return !!new bootstrap[name === 'popover' ? 'Popover' : 'Tooltip'](
      document.querySelector('[data-testid="toggle"]'),
    );
  }, type);
};

const openBootstrapRn = async (page: Page, type: 'popover' | 'tooltip') => {
  await page.setContent(
    '<!DOCTYPE html><html><head><style>body { margin: 0; }</style></head><body><div id="app"></div></body></html>',
  );
  await page.addScriptTag({ path: bundlePath });
  await page.evaluate(async (name) => {
    window.api.init('light');
    await window.api.renderScene(name);
  }, `${type} (long)`);
};

const getSize = async (page: Page) => {
  await page.locator('[data-testid="toggle"]').click();
  await page.waitForTimeout(400);

  return page.locator(OVERLAY).evaluate((element) => ({
    width: (element as HTMLElement).offsetWidth,
    height: (element as HTMLElement).offsetHeight,
  }));
};

for (const type of ['popover', 'tooltip'] as const) {
  // The second viewport is smaller than the maximum width of the popover.
  for (const width of [1300, 240]) {
    test(`${type} has the size of Bootstrap (${width}px)`, async ({
      context,
    }) => {
      const pages = await Promise.all([context.newPage(), context.newPage()]);

      await Promise.all(
        pages.map((page) => page.setViewportSize({ width, height: 900 })),
      );
      await openBootstrap(pages[0], type);
      await openBootstrapRn(pages[1], type);

      const [expected, actual] = await Promise.all(pages.map(getSize));

      expect(actual).toEqual(expected);
    });
  }
}
