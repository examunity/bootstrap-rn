import React from 'react';
import { Text, View } from '../../../src';
import allUtilities from '../../../src/theme/utilities';
import { borderRadii, breakpoints, nativeShadowDifference } from '../helpers';
import type { Case, CaseFile } from '../types';

const SIDES = ['top', 'right', 'bottom', 'left'];
const CORNERS = ['top-left', 'top-right', 'bottom-right', 'bottom-left'];

const getBorder = (side: string) =>
  ['width', 'color', 'style'].map((name) => `border-${side}-${name}`);

// Computed properties of shorthand properties.
const LONGHANDS: Record<string, string[]> = {
  border: SIDES.flatMap(getBorder),
  'border-color': SIDES.map((side) => `border-${side}-color`),
  'border-width': SIDES.map((side) => `border-${side}-width`),
  'border-radius': CORNERS.map((corner) => `border-${corner}-radius`),
  flex: ['flex-grow', 'flex-shrink', 'flex-basis'],
  gap: ['row-gap', 'column-gap'],
  'text-decoration': ['text-decoration-line'],
  ...Object.fromEntries(
    SIDES.map((side) => [`border-${side}`, getBorder(side)]),
  ),
  ...Object.fromEntries(
    ['margin', 'padding'].flatMap((name) => [
      [name, SIDES.map((side) => `${name}-${side}`)],
      [`${name}-horizontal`, [`${name}-left`, `${name}-right`]],
      [`${name}-vertical`, [`${name}-top`, `${name}-bottom`]],
    ]),
  ),
};

const isExcluded = (name: string) =>
  // Bootstrap has negative margins, but they are disabled by default.
  name.startsWith('negativeMargin') ||
  // Bootstrap has no classes with these names (anymore).
  name === 'textDecorationDeprecated' ||
  // Use the opacity instead of custom properties (see overrides.js).
  name === 'textOpacity' ||
  name === 'bgOpacity';

const utilities = Object.fromEntries(
  Object.entries(allUtilities).filter(([name]) => !isExcluded(name)),
);

const TEXT_PROPERTIES = /^(color|font-.*|line-height|text-.*)$/;

// Borders are only visible with a width and a style. Bootstrap sets the style of
// a side with the same class as the width, React Native has only one style.
const getBaseBorder = (properties: string[]) => {
  if (!properties[0].startsWith('border-') || /radius$/.test(properties[0])) {
    return undefined;
  }

  const isColor = properties.every((property) => property.endsWith('-color'));

  return {
    borderStyle: 'solid',
    ...((isColor || properties.length === 1) && { borderWidth: 1 }),
  } as const;
};

type Item = {
  name: string;
  isText: boolean;
  properties: string[];
  border: ReturnType<typeof getBaseBorder>;
};

const getItems = (breakpoint?: string): Item[] =>
  Object.values(utilities)
    .filter((utility) => !breakpoint || utility.responsive)
    .flatMap((utility) => {
      const properties = [utility.property].flat();
      const prefix = `${utility.class ?? properties[0]}${
        breakpoint ? `-${breakpoint}` : ''
      }`;

      const longhands = properties.flatMap(
        (property) => LONGHANDS[property] ?? [property],
      );

      return Object.keys(utility.values).map((key) => ({
        name: key === 'null' ? prefix : `${prefix}-${key}`,
        isText: TEXT_PROPERTIES.test(properties[0]),
        // The color and style of a border without a width are irrelevant.
        properties:
          key === '0'
            ? longhands.filter(
                (name) => !/^border-.*-(color|style)$/.test(name),
              )
            : longhands,
        border: getBaseBorder(longhands),
      }));
    });

// The default styles of a View.
const BASE_STYLE = 'position: relative; flex-shrink: 0';

const getCase = (breakpoint?: (typeof breakpoints)[number]): Case => {
  const items = getItems(breakpoint);

  return {
    name: `utilities${breakpoint ? ` (${breakpoint})` : ''}`,
    viewports: breakpoint && [breakpoint],
    properties: Object.fromEntries(
      items.map(({ name, properties }) => [name, properties]),
    ),
    html: `
      <div style="display: flex; flex-direction: column; height: 500px">
        ${items
          .map(
            ({ name, border }) =>
              `<div style="${BASE_STYLE}${border ? '; border-style: solid' : ''}${
                border?.borderWidth ? '; border-width: 1px' : ''
              }" class="${name}" data-testid="${name}"></div>`,
          )
          .join('')}
      </div>
    `,
    element: (
      <View style={{ height: 500 }}>
        {items.map(({ name, isText, border }) =>
          isText ? (
            <Text styleName={name} testID={name} key={name} />
          ) : (
            <View style={border} styleName={name} testID={name} key={name} />
          ),
        )}
      </View>
    ),
  };
};

const file: CaseFile = {
  cases: [getCase(), ...breakpoints.map(getCase)],
  differences: [
    {
      property: borderRadii,
      part: /^rounded-.*circle$/,
      reason: 'Not all supported React Native versions have percentage radii.',
    },
  ],
  nativeDifferences: [
    nativeShadowDifference,
    {
      property: 'font-family',
      part: /^font-monospace$/,
      reason: 'React Native has no font stacks.',
    },
  ],
};

export default file;
