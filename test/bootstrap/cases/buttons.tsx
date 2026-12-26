import React from 'react';
import { Button, ButtonGroup, ButtonToolbar, Text } from '../../../src';
import type { ButtonProps } from '../../../src';
import { colors, focusRingDifference } from '../helpers';
import type { Case, CaseFile } from '../types';

const button = (
  name: string,
  className: string,
  props: ButtonProps,
  states: Case['states'] = [],
): Case => ({
  name,
  inline: true,
  states,
  html: `<button class="btn ${className}" data-testid="button">Text</button>`,
  element: (
    <Button {...props} testID="button">
      <Text>Text</Text>
    </Button>
  ),
});

const group = (
  name: string,
  className: string,
  size: 'sm' | 'lg' | undefined,
  states: Case['states'] = [],
): Case => ({
  name,
  inline: true,
  states,
  html: `
    <div class="btn-group ${className}">
      <button class="btn btn-primary" data-testid="first">First</button>
      <button class="btn btn-primary" data-testid="second">Second</button>
      <button class="btn btn-primary active" data-testid="last">Last</button>
    </div>
  `,
  element: (
    <ButtonGroup size={size}>
      <Button testID="first">
        <Text>First</Text>
      </Button>
      <Button testID="second">
        <Text>Second</Text>
      </Button>
      <Button active testID="last">
        <Text>Last</Text>
      </Button>
    </ButtonGroup>
  ),
});

const file: CaseFile = {
  cases: [
    ...colors.flatMap((color) => [
      button(`btn-${color}`, `btn-${color}`, { color }, [
        'hover',
        'focus',
        'active',
      ]),
      button(
        `btn-${color}.active`,
        `btn-${color} active`,
        { color, active: true },
        ['hover', 'focus'],
      ),
      button(`btn-${color}.disabled`, `btn-${color} disabled`, {
        color,
        disabled: true,
      }),
      button(
        `btn-outline-${color}`,
        `btn-outline-${color}`,
        { color, outline: true },
        ['hover', 'focus', 'active'],
      ),
      button(
        `btn-outline-${color}.active`,
        `btn-outline-${color} active`,
        { color, outline: true, active: true },
        ['hover', 'focus'],
      ),
      button(`btn-outline-${color}.disabled`, `btn-outline-${color} disabled`, {
        color,
        outline: true,
        disabled: true,
      }),
    ]),
    button('btn-link', 'btn-link', { color: 'link' }, [
      'hover',
      'focus',
      'active',
    ]),
    button('btn-link.disabled', 'btn-link disabled', {
      color: 'link',
      disabled: true,
    }),
    button('btn-sm', 'btn-primary btn-sm', { size: 'sm' }),
    button('btn-lg', 'btn-primary btn-lg', { size: 'lg' }),
    group('btn-group', '', undefined, ['hover', 'focus', 'active']),
    group('btn-group-sm', 'btn-group-sm', 'sm'),
    group('btn-group-lg', 'btn-group-lg', 'lg'),
    {
      name: 'btn-group-vertical',
      inline: true,
      html: `
        <div class="btn-group-vertical">
          <button class="btn btn-primary" data-testid="first">First</button>
          <button class="btn btn-primary" data-testid="second">Longer button</button>
          <button class="btn btn-primary active" data-testid="last">Last</button>
        </div>
      `,
      element: (
        <ButtonGroup vertical>
          <Button testID="first">
            <Text>First</Text>
          </Button>
          <Button testID="second">
            <Text>Longer button</Text>
          </Button>
          <Button active testID="last">
            <Text>Last</Text>
          </Button>
        </ButtonGroup>
      ),
    },
    ...([undefined, 'sm', 'lg'] as const).map((size): Case => {
      const className = size ? `btn-${size}` : '';

      return {
        name: `dropdown-toggle-split ${className}`,
        inline: true,
        html: `
          <div class="btn-group">
            <button class="btn btn-primary ${className}" data-testid="button">Text</button>
            <button class="btn btn-primary ${className} dropdown-toggle dropdown-toggle-split" data-testid="toggle"><span class="visually-hidden">Toggle</span></button>
          </div>
        `,
        element: (
          <ButtonGroup>
            <Button size={size} testID="button">
              <Text>Text</Text>
            </Button>
            <Button size={size} split testID="toggle" />
          </ButtonGroup>
        ),
      };
    }),
    {
      name: 'btn-toolbar',
      html: `
        <div class="btn-toolbar" data-testid="toolbar">
          <button class="btn btn-primary" data-testid="first">First</button>
          <button class="btn btn-primary" data-testid="second">Second</button>
        </div>
      `,
      element: (
        <ButtonToolbar testID="toolbar">
          <Button testID="first">
            <Text>First</Text>
          </Button>
          <Button testID="second">
            <Text>Second</Text>
          </Button>
        </ButtonToolbar>
      ),
    },
  ],
  differences: [
    { ...focusRingDifference, cases: /^btn-link$/ },
    {
      property: 'width',
      cases: /^dropdown-toggle-split btn-lg$/,
      part: /^toggle$/,
      reason: 'The caret has the same size in all buttons.',
    },
  ],
};

export default file;
