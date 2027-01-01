// Tests the transitions in the browser: The values between the start and the
// end, and that closed elements are hidden or removed afterwards.
import { expect, test, type Page } from '@playwright/test';
import { bundlePath } from './globalSetup';
import type { PageApi } from './page';

type Sample = number | null;

declare const window: {
  api: PageApi;
  samples: Sample[];
  stopSampling: () => void;
};

const TOOLTIP = '[role="tooltip"]';
const ELEMENT = '[data-testid="element"]';

const open = async (page: Page, scene: string) => {
  await page.setContent(
    '<!DOCTYPE html><html><head><style>body { margin: 0; padding: 100px; }</style></head><body><div id="app"></div></body></html>',
  );
  await page.addScriptTag({ path: bundlePath });
  await page.evaluate(async (name) => {
    window.api.init('light');
    await window.api.renderScene(name);
  }, scene);
};

// Returns the values of an element in every frame while the action runs, null
// if the element doesn't exist or isn't displayed.
const sample = async (
  page: Page,
  selector: string,
  property: 'opacity' | 'height' | 'width' | 'x' | 'y' | 'red',
  action: () => Promise<unknown>,
  duration = 700,
) => {
  await page.evaluate(
    ([query, name]) => {
      let active = true;
      window.samples = [];
      window.stopSampling = () => {
        active = false;
      };

      const read = () => {
        const element = document.querySelector(query);

        if (!element) {
          return null;
        }

        const style = getComputedStyle(element);

        if (style.display === 'none') {
          return null;
        }

        if (name === 'opacity') {
          return Number(style.opacity);
        }

        if (name === 'red') {
          return Number(style.color.match(/[\d.]+/)?.[0]);
        }

        return element.getBoundingClientRect()[name as 'x'];
      };

      const next = () => {
        // The last frame may run after the next sampling started.
        if (active) {
          window.samples.push(read());
          requestAnimationFrame(next);
        }
      };

      next();
    },
    [selector, property],
  );
  await action();
  await page.waitForTimeout(duration);

  return page.evaluate(() => {
    window.stopSampling();
    return window.samples;
  });
};

const between = (samples: Sample[], min: number, max: number) =>
  samples.filter((value) => value !== null && value > min && value < max);

const isSorted = (samples: Sample[], direction: 1 | -1) => {
  const values = samples.filter((value): value is number => value !== null);

  return values.every(
    (value, i) => i === 0 || (value - values[i - 1]) * direction >= -0.01,
  );
};

const click =
  (page: Page, id = 'toggle') =>
  () =>
    page.locator(`[data-testid="${id}"]`).click();

const last = (samples: Sample[]) => samples[samples.length - 1];

test('button changes its colors', async ({ page }) => {
  await open(page, 'button');

  const samples = await sample(
    page,
    '[data-testid="text"]',
    'red',
    () => page.locator(ELEMENT).hover(),
    400,
  );

  // From $primary to white.
  expect(samples[0]).toBe(13);
  expect(between(samples, 13, 255).length).toBeGreaterThan(1);
  expect(last(samples)).toBe(255);
});

test('progress bar changes its width', async ({ page }) => {
  await open(page, 'progress');

  const samples = await sample(page, ELEMENT, 'width', click(page), 900);
  const width = last(samples) as number;

  expect(width).toBeGreaterThan(100);
  expect(between(samples, 1, width - 1).length).toBeGreaterThan(3);
});

for (const [scene, selector, viewport] of [
  ['collapse', ELEMENT, 1300],
  ['navbar', ELEMENT, 800],
  ['accordion', ':has(> [data-testid="body"])', 1300],
] as const) {
  test(`${scene} opens and closes`, async ({ page }) => {
    await page.setViewportSize({ width: viewport, height: 900 });
    await open(page, scene);

    await expect(page.locator(selector)).toBeHidden();
    await expect(page.locator(selector)).toHaveCount(1);

    const opening = await sample(page, selector, 'height', click(page));
    const height = last(opening) as number;

    expect(height).toBeGreaterThanOrEqual(100);
    expect(between(opening, 1, height - 1).length).toBeGreaterThan(3);
    expect(isSorted(opening, 1)).toBe(true);
    // The height is automatic again.
    expect(
      await page.evaluate(
        (query) =>
          (document.querySelector(query) as HTMLElement | null)?.style.height,
        selector,
      ),
    ).toBe('');

    const closing = await sample(page, selector, 'height', click(page));

    expect(closing[0]).toBe(height);
    expect(between(closing, 1, height - 1).length).toBeGreaterThan(3);
    expect(isSorted(closing, -1)).toBe(true);

    expect(last(closing)).toBe(null);
    await expect(page.locator(selector)).toBeHidden();
    await expect(page.locator(selector)).toHaveCount(1);
  });
}

test('navbar keeps its content mounted', async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 900 });
  await open(page, 'navbar input');

  const input = page.locator('[data-testid="input"]');

  await click(page)();
  await input.fill('Text');
  await click(page)();
  await expect(input).toBeHidden();
  await expect(input).toHaveValue('Text');

  // Expanded by the viewport.
  await page.setViewportSize({ width: 1300, height: 900 });
  await expect(input).toBeVisible();
  await expect(input).toHaveValue('Text');
});

test('collapse that is visible from the beginning only closes with a transition', async ({
  page,
}) => {
  await open(page, 'collapse (visible)');

  await expect(page.locator(ELEMENT)).toHaveCSS('height', '100px');

  const closing = await sample(page, ELEMENT, 'height', click(page));

  expect(closing[0]).toBe(100);
  expect(between(closing, 1, 99).length).toBeGreaterThan(3);
  expect(last(closing)).toBe(null);
});

test('collapse with spacing opens and closes without a jump', async ({
  page,
}) => {
  await open(page, 'collapse (spacing)');

  const parent = '[data-testid="parent"]';
  const closing = await sample(page, parent, 'height', click(page));
  const opening = await sample(page, parent, 'height', click(page));
  const [max, min] = [closing[0] as number, last(closing) as number];

  // Content, margin, paddings and borders.
  expect(max - min).toBe(170);
  expect(isSorted(closing, -1)).toBe(true);
  // The transition ends slowly, so there is only a small change at the end.
  expect(between(closing, min, min + 10).length).toBeGreaterThan(1);

  expect(opening[0]).toBe(min);
  expect(last(opening)).toBe(max);
  expect(isSorted(opening, 1)).toBe(true);
  expect(between(opening, max - 10, max).length).toBeGreaterThan(1);
});

test('collapse can be closed while it opens', async ({ page }) => {
  await open(page, 'collapse');

  const samples = await sample(page, ELEMENT, 'height', async () => {
    await click(page)();
    await page.waitForTimeout(100);
    await click(page)();
  });
  const values = samples.filter((value) => value !== null);
  const max = Math.max(...values);

  expect(max).toBeLessThan(100);
  // It continues from the current height.
  expect(isSorted(samples.slice(0, samples.indexOf(max) + 1), 1)).toBe(true);
  expect(isSorted(samples.slice(samples.indexOf(max)), -1)).toBe(true);
  expect(last(samples)).toBe(null);
});

test('modal opens and closes', async ({ page }) => {
  await open(page, 'modal');

  const opening = await sample(page, ELEMENT, 'opacity', click(page));

  expect(between(opening, 0, 1).length).toBeGreaterThan(1);
  expect(last(opening)).toBe(1);

  const { y } = (await page.locator('[data-testid="body"]').boundingBox())!;

  const closing = await sample(page, ELEMENT, 'opacity', async () => {
    await page.keyboard.press('Escape');
    // Closes only once.
    await page.keyboard.press('Escape');
  });

  expect(between(closing, 0, 1).length).toBeGreaterThan(1);
  expect(last(closing)).toBe(null);
  await expect(page.locator('[data-testid="closed"]')).toHaveText('1');

  const slide = await sample(page, '[data-testid="body"]', 'y', click(page));

  expect(between(slide, y - 50, y - 1).length).toBeGreaterThan(3);
  expect(last(slide)).toBe(y);
});

for (const scene of ['offcanvas', 'navbar offcanvas']) {
  test(`${scene} opens and closes`, async ({ page }) => {
    await open(page, scene);

    const opening = await sample(page, ELEMENT, 'x', click(page));

    expect(between(opening, -400, 0).length).toBeGreaterThan(3);
    expect(isSorted(opening, 1)).toBe(true);
    expect(last(opening)).toBe(0);

    const closing = await sample(page, ELEMENT, 'x', () =>
      page.keyboard.press('Escape'),
    );

    expect(between(closing, -400, 0).length).toBeGreaterThan(3);
    expect(last(closing)).toBe(null);
  });
}

test('offcanvas of a navbar keeps the focus of its inputs', async ({
  page,
}) => {
  await open(page, 'navbar offcanvas');
  await click(page)();

  const input = page.locator('[data-testid="input"]');

  await input.click();
  await page.keyboard.type('text');

  await expect(input).toHaveValue('text');
});

for (const [scene, opacity] of [
  ['tooltip', 0.9],
  ['popover', 1],
] as const) {
  test(`${scene} fades`, async ({ page }) => {
    await open(page, scene);

    const show = () =>
      scene === 'tooltip'
        ? page.locator('[data-testid="toggle"]').hover()
        : click(page)();
    const hide = () =>
      scene === 'tooltip' ? page.mouse.move(1, 1) : click(page)();

    const opening = await sample(page, TOOLTIP, 'opacity', show);

    expect(between(opening, 0, opacity).length).toBeGreaterThan(1);
    expect(last(opening)).toBe(opacity);

    const { x } = (await page.locator(TOOLTIP).boundingBox())!;
    const positions = await sample(page, TOOLTIP, 'x', hide);

    // It keeps its position.
    expect([...new Set(positions)]).toEqual([x, null]);
    expect(last(positions)).toBe(null);
  });
}

test('there are no transitions with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, 'collapse');

  const opening = await sample(page, ELEMENT, 'height', click(page), 300);
  const closing = await sample(page, ELEMENT, 'height', click(page), 300);

  expect(between([...opening, ...closing], 0, 100)).toEqual([]);
  expect(last(opening)).toBe(100);
  expect(last(closing)).toBe(null);

  await open(page, 'button');
  await expect(page.locator(ELEMENT)).toHaveCSS('transition-property', 'none');
});
