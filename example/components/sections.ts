import examples from '../../examples';

// Folders of the examples with their titles. The sections and their order are
// the same as in the docs, see website/sidebars.js. The links to the docs are
// built from the titles.
const SECTIONS: Record<string, Record<string, string>> = {
  Layout: {
    breakpoints: 'Breakpoints',
    containers: 'Containers',
    grid: 'Grid',
    columns: 'Columns',
    gutters: 'Gutters',
  },
  Content: {
    typography: 'Typography',
    image: 'Images',
    table: 'Tables',
    figure: 'Figures',
  },
  Forms: {
    input: 'Form control',
    picker: 'Select',
    checks: 'Checks & radios',
    range: 'Range',
    inputGroup: 'Input group',
    floatingLabel: 'Floating labels',
    formLayout: 'Layout',
    validation: 'Validation',
  },
  Components: {
    accordion: 'Accordion',
    alert: 'Alerts',
    badge: 'Badge',
    breadcrumb: 'Breadcrumb',
    button: 'Buttons',
    buttonGroup: 'Button group',
    card: 'Card',
    carousel: 'Carousel',
    closeButton: 'Close button',
    collapse: 'Collapse',
    dropdown: 'Dropdowns',
    listGroup: 'List group',
    modal: 'Modal',
    navbar: 'Navbar',
    nav: 'Navs & tabs',
    offcanvas: 'Offcanvas',
    pagination: 'Pagination',
    placeholder: 'Placeholders',
    popover: 'Popovers',
    progress: 'Progress',
    spinner: 'Spinners',
    toast: 'Toasts',
    tooltip: 'Tooltips',
  },
  Helpers: {
    coloredLinks: 'Colored links',
    iconLink: 'Icon link',
    ratio: 'Ratio',
    stack: 'Stacks',
    verticalRule: 'Vertical rule',
  },
  Utilities: {
    utilities: 'API',
    background: 'Background',
    borders: 'Borders',
    colors: 'Colors',
    display: 'Display',
    flex: 'Flex',
    interactions: 'Interactions',
    opacity: 'Opacity',
    overflow: 'Overflow',
    position: 'Position',
    shadows: 'Shadows',
    sizing: 'Sizing',
    spacing: 'Spacing',
    text: 'Text',
    zIndex: 'Z-index',
  },
};

export const titles: Record<string, string> = Object.assign(
  {},
  ...Object.values(SECTIONS),
);

const DOCS_URL = 'https://examunity.github.io/bootstrap-rn';

// Returns e.g. "checks-radios" for "Checks & radios".
const getSlug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// Pages of the docs by folder. Folders that are missing above have none.
export const docsUrls: Record<string, string | undefined> = Object.fromEntries(
  Object.entries(SECTIONS).flatMap(([section, groups]) =>
    Object.entries(groups).map(([group, title]) => [
      group,
      `${DOCS_URL}/${getSlug(section)}/${getSlug(title)}`,
    ]),
  ),
);

// Shows new folders in the menu, even if they are missing above.
const others = Object.keys(examples)
  .map((name) => name.split('/')[0])
  .filter((group) => !(group in titles));

const sections = Object.entries({
  ...SECTIONS,
  ...(others.length > 0 && {
    Other: Object.fromEntries(others.map((group) => [group, group])),
  }),
}).map(([title, groups]) => ({ title, groups: Object.entries(groups) }));

export default sections;
