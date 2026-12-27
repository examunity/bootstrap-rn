import postcss from 'postcss';

type Entry = { classes: RegExp; reason: string };

// Classes of Bootstrap that bootstrap-rn doesn't have. Remove an entry after
// adding a case for it.
const missingClasses: Entry[] = [
  // Different in React Native.
  {
    classes: /^form-control-color$/,
    reason: 'React Native has no input for colors.',
  },
  {
    classes: /^card-link$/,
    reason: 'Adds only a space between links, use Stack with a gap instead.',
  },
  {
    classes: /^(link-opacity|link-offset|link-underline)/,
    reason:
      'Requires custom properties. Use the style textDecorationLine or a color with an alpha channel.',
  },
  {
    classes: /^(collapsed|accordion-collapse|pointer-event)$/,
    reason: 'Selectors for JavaScript, replaced by props.',
  },
  {
    classes: /^carousel-(dark|item-)/,
    reason: 'Replaced by the dark theme and the animations of React Native.',
  },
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
    classes: /^(fade|collapsing|showing|hiding)$/,
    reason: 'States of the transitions, see transitions.spec.ts.',
  },
  {
    classes: /^(collapse-horizontal|modal-static)$/,
    reason: 'There are no transitions for the width and a static backdrop.',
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
    classes: /^\.table(-\w+)? > cell:hover|^\.icon-link-hover:hover/,
    reason:
      'Only in use while hovering, see the cases table-active and icon-link-hover.',
  },
  {
    classes: /^\.collapsing$/,
    reason: 'Only in use during the transition, see transitions.spec.ts.',
  },
  {
    classes: /^\.offset-0$/,
    reason: 'Bootstrap has no class for the default value.',
  },
  {
    classes: /^\.form-range(:focus::thumb|::thumb:active)$/,
    reason: 'The styles of the thumb can not be read from the browser.',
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
