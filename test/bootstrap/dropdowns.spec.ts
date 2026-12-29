// Compares when dropdowns of a navbar are closed with the JavaScript of
// Bootstrap.
import fs from 'fs';
import { expect, test, type Page } from '@playwright/test';
import { bundlePath } from './globalSetup';
import type { PageApi } from './page';

declare const window: { api: PageApi };

const stylesheet = fs.readFileSync(
  require.resolve('bootstrap/dist/css/bootstrap.css'),
  'utf8',
);

const getMarkup = (expand: boolean) => `
  <nav class="navbar ${expand ? 'navbar-expand' : ''}">
    <div class="navbar-nav">
      <div class="nav-item dropdown">
        <a class="nav-link" href="#" role="button" data-bs-toggle="dropdown" data-testid="toggle">Toggle</a>
        <div class="dropdown-menu" data-testid="menu">
          <button type="button" class="dropdown-item" data-testid="item">Item</button>
          <span class="dropdown-item-text" data-testid="text">Text</span>
        </div>
      </div>
      <button type="button" class="nav-link" data-testid="link">Link</button>
    </div>
  </nav>
  <div data-testid="pressed">0</div>`;

const openBootstrap = async (page: Page, expand: boolean) => {
  await page.setContent(
    `<!DOCTYPE html><html><head><style>${stylesheet}</style></head><body>${getMarkup(expand)}</body></html>`,
  );
  await page.addScriptTag({
    path: require.resolve('bootstrap/dist/js/bootstrap.bundle.js'),
  });
  await page.evaluate(() => {
    const pressed = document.querySelector('[data-testid="pressed"]')!;

    document
      .querySelector('[data-testid="link"]')!
      .addEventListener('click', () => {
        pressed.textContent = `${Number(pressed.textContent) + 1}`;
      });
  });
};

const openBootstrapRn = async (page: Page, expand: boolean) => {
  await page.setContent(
    '<!DOCTYPE html><html><head><style>body { margin: 0; }</style></head><body><div id="app"></div></body></html>',
  );
  await page.addScriptTag({ path: bundlePath });
  await page.evaluate(
    async (name) => {
      window.api.init('light');
      await window.api.renderScene(name);
    },
    expand ? 'navbar dropdown (expanded)' : 'navbar dropdown',
  );
};

const getCenter = async (page: Page, id: string) => {
  const box = (await page.locator(`[data-testid="${id}"]`).boundingBox())!;

  return [box.x + box.width / 2, box.y + box.height / 2] as const;
};

// Presses with the mouse like a user, so without waiting until the element is
// not covered or moving.
const press = async (page: Page, x: number, y: number) => {
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.waitForTimeout(100);
  await page.mouse.up();
  await page.waitForTimeout(200);
};

const getState = async (page: Page) => ({
  visible: await page.locator('[data-testid="menu"]').isVisible(),
  pressed: await page.locator('[data-testid="pressed"]').textContent(),
});

const actions: Record<string, (page: Page) => Promise<void>> = {
  'a press on a link': async (page) =>
    press(page, ...(await getCenter(page, 'link'))),
  'a press on an empty area': (page) => press(page, 600, 600),
  'a press on the toggle': async (page) =>
    press(page, ...(await getCenter(page, 'toggle'))),
  'a press on an item': async (page) =>
    press(page, ...(await getCenter(page, 'item'))),
  // Closes after the press, so that elements don't move while it is pressed.
  'the start of a press on a link': async (page) => {
    await page.mouse.move(...(await getCenter(page, 'link')));
    await page.mouse.down();
    await page.waitForTimeout(200);
  },
  'the escape key': async (page) => {
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
  },
};

for (const expand of [false, true]) {
  for (const [name, action] of Object.entries(actions)) {
    test(`${expand ? 'expanded' : 'collapsed'} navbar dropdown reacts to ${name} like Bootstrap`, async ({
      context,
    }) => {
      const pages = await Promise.all([context.newPage(), context.newPage()]);

      await openBootstrap(pages[0], expand);
      await openBootstrapRn(pages[1], expand);

      const states = [];

      for (const page of pages) {
        await press(page, ...(await getCenter(page, 'toggle')));
        expect(await getState(page)).toEqual({ visible: true, pressed: '0' });

        await action(page);
        states.push(await getState(page));
      }

      expect(states[1]).toEqual(states[0]);
    });
  }
}
