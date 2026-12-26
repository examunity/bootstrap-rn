import postcss from 'postcss';

type Entry = { classes: RegExp; reason: string };

// Classes of Bootstrap that bootstrap-rn doesn't have. Remove an entry after
// adding a case for it.
const missingClasses: Entry[] = [
  // Components and variants that could be added.
  {
    classes: /^accordion|^collapsed$/,
    reason: 'Accordion does not exist yet.',
  },
  {
    classes: /^carousel|^pointer-event$/,
    reason: 'Carousel does not exist yet.',
  },
  { classes: /^(table|caption-top)/, reason: 'Table does not exist yet.' },
  {
    classes: /^(input-group|has-validation)/,
    reason: 'Input group does not exist yet.',
  },
  { classes: /^form-floating$/, reason: 'Floating labels do not exist yet.' },
  { classes: /^form-range$/, reason: 'Range does not exist yet.' },
  {
    classes:
      /^(form-control-(plaintext|color)|col-form-label|form-check-inline)/,
    reason: 'These variants of the form components do not exist yet.',
  },
  {
    classes: /^(in)?valid-tooltip$/,
    reason: 'Validation tooltips do not exist yet.',
  },
  {
    classes: /^card-(title|subtitle|text|link|img|group|header-)/,
    reason: 'These parts of Card do not exist yet.',
  },
  {
    classes: /^nav-(underline|fill|justified)$/,
    reason: 'These variants of Nav do not exist yet.',
  },
  {
    classes: /^navbar-nav-scroll$/,
    reason: 'Scrolling of the navbar does not exist yet.',
  },
  {
    classes: /^pagination-(sm|lg)$/,
    reason: 'Pagination has no sizes yet.',
  },
  {
    classes: /^progress-(stacked|bar-)/,
    reason: 'These variants of Progress do not exist yet.',
  },
  {
    classes: /^list-group-(numbered|horizontal)/,
    reason: 'These variants of ListGroup do not exist yet.',
  },
  {
    classes: /^alert-(heading|link|dismissible)$/,
    reason: 'These parts of Alert do not exist yet.',
  },
  {
    classes: /^modal-(fullscreen|xxl)/,
    reason: 'These sizes of Modal do not exist yet.',
  },
  {
    classes: /^offcanvas-(sm|md|lg|xl|xxl)$/,
    reason: 'Responsive offcanvas exists only inside of Navbar.',
  },
  {
    classes: /^(btn-group-vertical|dropdown-toggle-split)$/,
    reason: 'These variants of ButtonGroup do not exist yet.',
  },
  {
    classes: /^(dropup|dropdown)-center$/,
    reason: 'Centered dropdowns do not exist yet.',
  },
  { classes: /^placeholder/, reason: 'Placeholder does not exist yet.' },
  {
    classes: /^(img|figure)/,
    reason: 'Styles for images and figures do not exist yet.',
  },
  {
    classes: /^(list-(unstyled|inline)|initialism|blockquote-footer)/,
    reason: 'These text styles do not exist yet.',
  },
  {
    classes: /^col(-(sm|md|lg|xl))?$|^col-xxl|^offset|^row-cols|^g[xy]?-/,
    reason: 'Not supported by Row and Col yet.',
  },
  {
    classes: /^(text-bg|link|icon-link|ratio|[hv]stack|vr$|bi$)/,
    reason: 'These helpers do not exist yet.',
  },
  // Different in React Native.
  {
    classes: /^(btn-check|btn-close-white|dropdown-menu-dark)$/,
    reason: 'Deprecated, or replaced by useToggle and the dark theme.',
  },
  {
    classes: /^nav-item$/,
    reason: 'Nav.Link has no wrapper, as there are no lists.',
  },
  {
    classes: /^(was-validated|dropdown-menu-start$|bs-(tooltip|popover)-auto$)/,
    reason: 'Selectors for JavaScript and HTML forms, replaced by props.',
  },
  {
    classes:
      /^(fade|collapsing|collapse-horizontal|showing|hiding|modal-static)$/,
    reason: 'There are no transitions.',
  },
  {
    classes:
      /^(clearfix|float|(sticky|fixed)-|position-(static|fixed|sticky)$)/,
    reason: 'React Native has no float and no fixed or sticky positions.',
  },
  {
    classes: /^(visually-hidden|stretched-link|focus-ring|text-truncate$)/,
    reason: 'Use the accessibility props and numberOfLines of React Native.',
  },
  // Utilities that are not generated (see scripts/generate-theme/overrides.js).
  {
    classes: /^(align|object-fit|overflow|order|visible$|invisible$)/,
    reason: 'Values that React Native does not support.',
  },
  {
    classes: /^d-(?!print)/,
    reason: 'React Native supports only the display values none and flex.',
  },
  { classes: /^d-print-/, reason: 'React Native does not print.' },
  {
    classes: /^(border|text|bg)-opacity-/,
    reason:
      'Requires custom properties. The utilities for texts and backgrounds use the opacity of the element.',
  },
  {
    classes: /^(text-(wrap|nowrap|break|reset)|bg-gradient)$/,
    reason: 'Not supported by React Native.',
  },
];

// Styles of bootstrap-rn without a case.
const missingStyles: Entry[] = [
  {
    classes: /^\.(col$|col-(sm|md|lg|xl|xxl)$|col-xxl-|offset)/,
    reason: 'Can not be used, as Col has no props for them yet.',
  },
  {
    classes: /^\.offcanvas-dialog|^\.form-switch\.form-check$/,
    reason: 'Not in use.',
  },
  {
    classes: /^m[xytbse]?-(\w+-)?n\d$/,
    reason: 'Bootstrap has no classes for negative margins by default.',
  },
  {
    classes: /^(text|bg)-opacity-/,
    reason: 'Uses the opacity of the element instead of custom properties.',
  },
  {
    classes: /^text-(none|underline|line-through)$/,
    reason: 'Deprecated names of text-decoration-*.',
  },
];

const check = (names: string[], entries: Entry[]) => {
  const isListed = (name: string) =>
    entries.some(({ classes }) => classes.test(name));

  return [
    ...names.filter((name) => !isListed(name)),
    ...entries
      .filter(({ classes }) => !names.some((name) => classes.test(name)))
      .map(({ classes }) => `Unused entry: ${classes}`),
  ];
};

// Returns all classes of Bootstrap that are neither in the html of a case nor
// listed above.
export const getMissingClasses = (stylesheet: string, html: string[]) => {
  const classes = new Set<string>();
  const covered = new Set(
    html.flatMap((item) =>
      [...item.matchAll(/class="([^"]*)"/g)].flatMap((match) =>
        match[1].split(/\s+/),
      ),
    ),
  );

  postcss.parse(stylesheet).walkRules((rule) => {
    [...rule.selector.matchAll(/\.([a-z][\w-]*)/gi)].forEach((match) => {
      classes.add(match[1]);
    });
  });

  return check(
    [...classes].filter((name) => !covered.has(name)),
    missingClasses,
  );
};

// Returns all styles of bootstrap-rn that are not used by a case.
export const getMissingStyles = (defined: string[], used: string[]) =>
  check(
    defined.filter((name) => !used.includes(name)),
    missingStyles,
  );
