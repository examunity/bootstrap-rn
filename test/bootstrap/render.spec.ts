import fs from 'fs';
import { expect, test, type Page } from '@playwright/test';
import { checkDifferences, compare, getLabel, toFixture } from './compare';
import { caseFileNames, readStyles, writeStyles } from './fixtures';
import { bundlePath } from './globalSetup';
import { HEIGHT, WIDTHS } from './helpers';
import measure from './measure';
import { getMissingClasses, getMissingStyles } from './missing';
import type { PageApi } from './page';
import type { Case, Difference, Measurements, Mode, State } from './types';

declare const window: { api: PageApi };

const stylesheet = fs.readFileSync(
  require.resolve('bootstrap/dist/css/bootstrap.css'),
  'utf8',
);

// Space above the cases for the mouse and the first focused element.
const baseHtml = `
  <style>
    *, ::before, ::after { transition: none !important; animation: none !important; }
    body { margin: 0; }
    #start { display: block; height: 100px; outline: none; }
  </style>
  <div id="start" tabindex="0"></div>
`;

const openBootstrap = async (page: Page, mode: Mode) => {
  await page.setContent(
    `<!DOCTYPE html><html data-bs-theme="${mode}"><head><style>${stylesheet}</style>
    <style>
      #root { display: flow-root; }
      #root.inline { display: flex; align-items: flex-start; }
    </style></head>
    <body>${baseHtml}<div id="root"></div></body></html>`,
  );
};

const openBootstrapRn = async (page: Page, mode: Mode) => {
  await page.setContent(
    `<!DOCTYPE html><html><head></head><body>${baseHtml}<div id="app"></div></body></html>`,
  );
  await page.addScriptTag({ path: bundlePath });
  await page.evaluate((value) => window.api.init(value), mode);
};

// Uses the mouse and keyboard, as the states of some components are not set by
// css.
const setState = async (page: Page, state: State) => {
  const box = await page.locator('[data-testid]').first().boundingBox();

  if (!box) {
    throw new Error('Element is not visible.');
  }

  const x = box.x + Math.min(box.width / 2, 20);
  const y = box.y + box.height / 2;

  if (state === 'hover' || state === 'active') {
    await page.mouse.move(x, y);
  }

  if (state === 'active') {
    await page.mouse.down();
  }

  if (state === 'focus') {
    await page.locator('#start').focus();
    await page.keyboard.press('Tab');
  }

  await page.waitForTimeout(20);
};

const resetState = async (page: Page, state: State) => {
  await page.mouse.move(1, 1);

  if (state === 'active') {
    await page.mouse.up();
  }

  await page.evaluate(() => {
    (document.activeElement as HTMLElement | null)?.blur();
  });
  await page.waitForTimeout(20);
};

const setCase = async (
  [bootstrap, bootstrapRn]: Page[],
  file: string,
  item: Omit<Case, 'element'>,
) => {
  await Promise.all([
    bootstrap.evaluate(
      ({ html, inline }) => {
        const root = document.getElementById('root') as HTMLElement;
        root.className = inline ? 'inline' : '';
        root.innerHTML = html;
      },
      { html: item.html, inline: item.inline },
    ),
    bootstrapRn.evaluate(
      ([fileName, name]) => window.api.render(fileName, name),
      [file, item.name],
    ),
  ]);
};

const measureAll = async (
  pages: Page[],
  file: string,
  items: Omit<Case, 'element'>[],
) => {
  const styles: Measurements = {};
  const results: ReturnType<typeof compare> = [];

  for (const item of items) {
    for (const viewport of item.viewports ?? [undefined]) {
      await Promise.all(
        pages.map((page) =>
          page.setViewportSize({
            width: WIDTHS[viewport ?? 'xl'],
            height: HEIGHT,
          }),
        ),
      );
      await setCase(pages, file, item);

      for (const state of ['default', ...(item.states ?? [])] as State[]) {
        const label = getLabel(item.name, viewport, state);

        if (state !== 'default') {
          await Promise.all(pages.map((page) => setState(page, state)));
        }

        const [expected, actual] = await Promise.all([
          pages[0].evaluate(measure, { properties: item.properties }),
          pages[1].evaluate(measure, {
            parts: item.parts,
            properties: item.properties,
          }),
        ]);

        if (state !== 'default') {
          await Promise.all(pages.map((page) => resetState(page, state)));
        }

        styles[label] = toFixture(expected);
        results.push(
          ...compare({ item: item as Case, label, state, expected, actual }),
        );
      }
    }
  }

  return { styles, results };
};

type SerializedDifference = Omit<Difference, 'cases' | 'part'> & {
  cases?: string;
  part?: string;
};

const parseDifference = (entry: SerializedDifference): Difference => ({
  ...entry,
  cases: entry.cases ? new RegExp(entry.cases) : undefined,
  part: entry.part ? new RegExp(entry.part) : undefined,
});

const openPages = async (
  context: { newPage: () => Promise<Page> },
  mode: Mode,
) => {
  const pages = await Promise.all([context.newPage(), context.newPage()]);
  const errors: string[] = [];

  pages[1].on('pageerror', (error) => errors.push(error.message));
  pages[1].on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text());
    }
  });

  await openBootstrap(pages[0], mode);
  await openBootstrapRn(pages[1], mode);

  return { pages, errors };
};

// The slowest test is the first one, so that the others run at the same time.
test('all styles and classes have a case', async ({ context }) => {
  test.slow();

  const { pages } = await openPages(context, 'light');
  const html: string[] = [];

  for (const file of caseFileNames) {
    const { cases } = await pages[1].evaluate(
      (name) => window.api.getCases(name),
      file,
    );

    for (const item of cases) {
      html.push(item.html);
      await setCase(pages, file, item);
    }
  }

  const { defined, used } = await pages[1].evaluate(() =>
    window.api.getStyleKeys(),
  );

  expect
    .soft(getMissingClasses(stylesheet, html), 'Classes of Bootstrap')
    .toEqual([]);
  expect
    .soft(getMissingStyles(defined, used), 'Styles of bootstrap-rn')
    .toEqual([]);
});

for (const mode of ['light', 'dark'] as const) {
  for (const file of caseFileNames) {
    test(`${file} (${mode})`, async ({ context }, { config }) => {
      const { pages, errors } = await openPages(context, mode);
      const { cases, differences } = await pages[1].evaluate(
        (name) => window.api.getCases(name),
        file,
      );
      const { styles, results } = await measureAll(pages, file, cases);

      if (config.updateSnapshots !== 'none') {
        writeStyles(file, mode, styles);
      }

      expect(errors).toEqual([]);
      expect(
        checkDifferences(results, differences.map(parseDifference), mode),
        'Differences to Bootstrap',
      ).toEqual([]);
      expect(
        readStyles(file, mode),
        'Saved styles of Bootstrap (npm run test:render -- --update-snapshots)',
      ).toEqual(styles);
    });
  }
}
