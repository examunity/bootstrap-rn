// All differences between Bootstrap's Sass files and our generated theme.
//
// Everything else is converted automatically. The generator fails if an entry
// is not used (anymore) or if the original value of an entry (from) changed, so
// that this file has to be reviewed on Bootstrap updates.

/* eslint-disable no-template-curly-in-string */

const inheritedColor = 'React Native has no "inherit", null keeps the color.';
const lineHeight =
  'Components multiply the font size with the line height, so it is required.';

// Variables that are not part of the theme.
const skippedVariables = [
  [/^enable-/, 'Options of the Sass build.'],
  [/^(variable-)?prefix$/, 'There are no custom properties.'],
  [/^color-mode-type$/, 'Color modes are implemented by makeTheme.'],
  [/^escaped-characters$/, 'Part of the escapeSvg function.'],
];

// React Native has no em unit. The value is multiplied with a font size, or
// uses rem if the variable is defined before the font sizes.
const em = {
  'icon-link-underline-offset': 'rem',
  'icon-link-icon-size': 'rem',
  'caret-width': 'rem',
  'small-font-size': 'font-size-base',
  'sub-sup-font-size': 'font-size-base',
  'mark-padding': 'font-size-base',
  'input-height-inner': 'input-font-size',
  'input-height-inner-half': 'input-font-size',
  'input-height-inner-quarter': 'input-font-size',
  'input-height': 'input-font-size',
  'input-height-sm': 'input-font-size-sm',
  'input-height-lg': 'input-font-size-lg',
  'form-check-input-width': 'font-size-base',
  'form-check-padding-start': 'font-size-base',
  'form-check-input-border-radius': 'font-size-base',
  'form-switch-width': 'font-size-base',
  'form-switch-padding-start': 'font-size-base',
  'form-floating-label-height': 'font-size-base',
  'badge-font-size': 'font-size-base',
  'badge-padding-y': 'badge-font-size',
  'badge-padding-x': 'badge-font-size',
  'spinner-vertical-align': 'font-size-base',
  'spinner-border-width': 'font-size-base',
  'spinner-border-width-sm': 'font-size-base',
  'btn-close-width': 'font-size-base',
  'btn-close-padding-x': 'font-size-base',
};

// Maps with numbers instead of strings.
const numericMaps = {
  'grid-breakpoints': 'The breakpoints are compared with the window width.',
};

const fontStack = (source) =>
  JSON.stringify(JSON.stringify(source.replace(/"/g, "'")));

// Replaced values. The new value is code for the css template.
const variables = {
  'icon-link-icon-transform': {
    from: 'translate3d(.25em, 0, 0)',
    to: 'translateX(0.25rem)',
    reason: 'React Native has no translate3d and no em unit.',
  },
  'font-family-sans-serif': {
    to: (source) => `\${() =>
      Platform.select({
        native: 'System',
        default: ${fontStack(source)},
      })}`,
    reason: 'React Native supports a single font only.',
  },
  'font-family-monospace': {
    to: (source) => `\${() =>
      Platform.select({
        android: 'monospace',
        ios: 'Courier New',
        default: ${fontStack(source)},
      })}`,
    reason: 'React Native supports a single font only.',
  },
  'font-weight-lighter': {
    from: 'lighter',
    to: '100',
    reason: 'No relative weights. This is the result for normal text.',
  },
  'font-weight-bolder': {
    from: 'bolder',
    to: '700',
    reason: 'No relative weights. This is the result for normal text.',
  },
  'headings-color': { from: 'inherit', to: 'null', reason: inheritedColor },
  'headings-color-dark': {
    from: 'inherit',
    to: 'null',
    reason: inheritedColor,
  },
  'hr-color': { from: 'inherit', to: 'null', reason: inheritedColor },
  'form-label-font-size': {
    from: 'null',
    to: '$font-size-base',
    reason: lineHeight,
  },
  'breadcrumb-font-size': {
    from: 'null',
    to: '$font-size-base',
    reason: lineHeight,
  },
  'breadcrumb-divider': {
    from: 'quote("/")',
    to: "${() => '/'}",
    reason: 'Used as text and not as css value.',
  },
  'form-check-radio-border-radius': {
    from: '50%',
    to: '$form-check-input-width * 0.5',
    reason: 'Not all supported React Native versions have percentage radii.',
  },
  'modal-content-border-color': {
    from: 'var(--#{$prefix}border-color-translucent)',
    to: 'rgba($black, 0.65)',
    reason:
      'React Native has no background-clip, so the border is drawn on top of the background of the modal instead of the backdrop.',
  },
  'offcanvas-vertical-height': {
    from: '30vh',
    to: '200px',
    reason: 'React Native has no viewport units.',
  },
};

// Variables with a different value in the dark theme, in addition to the ones
// with a "-dark" variable.
const dark = {
  'btn-close-color': {
    to: 'white',
    reason: 'Bootstrap inverts the icon with a filter.',
  },
  'carousel-control-color': {
    to: 'black',
    reason: 'Bootstrap inverts the icons with a filter.',
  },
  'modal-content-border-color': {
    to: 'border-color-translucent-dark',
    reason: 'The value of the light theme is replaced (see variables).',
  },
  'navbar-light-toggler-icon-bg': {
    to: 'navbar-dark-toggler-icon-bg',
    reason: 'See color-mode(dark) in _navbar.scss.',
  },
};

// Utilities that are not supported.
const skippedUtilities = {
  float: 'Not supported by React Native.',
  'object-fit': 'Images are backgrounds on web, use resizeMode instead.',
  'overflow-x': 'Not supported by React Native.',
  'overflow-y': 'Not supported by React Native.',
  'focus-ring': 'Requires custom properties.',
  'border-opacity': 'Requires custom properties.',
  order: 'Not supported by React Native.',
  'white-space': 'Not supported by React Native, use numberOfLines instead.',
  'word-wrap': 'Not supported by React Native.',
  'link-opacity': 'Requires custom properties.',
  'link-offset': 'Not supported by React Native.',
  'link-underline': 'Requires custom properties.',
  'link-underline-opacity': 'Requires custom properties.',
  gradient: 'Not supported by React Native.',
  visibility: 'Not supported by React Native, use opacity instead.',
};

// Values of utilities that are not supported.
const skippedUtilityValues = {
  align: {
    values: ['baseline', 'text-bottom', 'text-top'],
    reason: 'React Native supports top, middle and bottom.',
  },
  overflow: {
    values: ['auto'],
    reason: 'React Native supports hidden, visible and scroll.',
  },
  display: {
    values: [
      'inline',
      'inline-block',
      'block',
      'grid',
      'inline-grid',
      'table',
      'table-row',
      'table-cell',
      'inline-flex',
    ],
    reason: 'React Native supports flex and none.',
  },
  position: {
    values: ['static', 'fixed', 'sticky'],
    reason: 'React Native supports relative and absolute.',
  },
  color: { values: ['reset'], reason: 'React Native has no "inherit".' },
};

// Replaced values of utilities.
const utilityValues = {
  'line-height': {
    values: {
      1: "(t: ThemeVariables) => t['font-size-base']",
      sm: "(t: ThemeVariables) => `${t['font-size-base']} * ${t['line-height-sm']}`",
      base: "(t: ThemeVariables) => `${t['font-size-base']} * ${t['line-height-base']}`",
      lg: "(t: ThemeVariables) => `${t['font-size-base']} * ${t['line-height-lg']}`",
    },
    reason: 'React Native has no relative line heights.',
  },
  rounded: {
    values: { circle: "'500px'" },
    reason: 'Not all supported React Native versions have percentage radii.',
  },
  'rounded-top': {
    values: { circle: "'500px'" },
    reason: 'Not all supported React Native versions have percentage radii.',
  },
  'rounded-end': {
    values: { circle: "'500px'" },
    reason: 'Not all supported React Native versions have percentage radii.',
  },
  'rounded-bottom': {
    values: { circle: "'500px'" },
    reason: 'Not all supported React Native versions have percentage radii.',
  },
  'rounded-start': {
    values: { circle: "'500px'" },
    reason: 'Not all supported React Native versions have percentage radii.',
  },
};

// Utilities that set a custom property in Bootstrap.
const utilityProperties = {
  'text-opacity': {
    property: 'opacity',
    reason: 'There are no custom properties, so the whole text is affected.',
  },
  'bg-opacity': {
    property: 'opacity',
    reason: 'There are no custom properties, so the whole view is affected.',
  },
};

module.exports = {
  skippedVariables,
  em,
  numericMaps,
  variables,
  dark,
  skippedUtilities,
  skippedUtilityValues,
  utilityValues,
  utilityProperties,
};
