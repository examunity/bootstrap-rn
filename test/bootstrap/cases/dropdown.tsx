import React from 'react';
import { Button, Dropdown, Text, View } from '../../../src';
import { breakpoints, getPrevious, nativeDropdownDifference } from '../helpers';
import type { Case, CaseFile } from '../types';

type Direction = 'up' | 'down' | 'start' | 'end';

const getToggle = (direction: Direction) =>
  `<button class="btn btn-primary dropdown-toggle" data-testid="toggle">${
    // The space before the caret, as in the examples of Bootstrap.
    direction === 'start' ? ' Menu' : 'Menu '
  }</button>`;

const menu = (
  name: string,
  className: string,
  direction: Direction,
  props?: React.ComponentProps<typeof Dropdown.Menu>,
  viewports?: Case['viewports'],
): Case => ({
  name,
  viewports,
  // Margin, so that there is enough space for all directions.
  html: `
    <div style="margin: 200px 400px; min-width: 200px">
      <div class="drop${direction}" data-testid="dropdown">
        ${getToggle(direction)}
        <div class="dropdown-menu show ${className}" data-bs-popper="static" data-testid="menu">
          <a class="dropdown-item" data-testid="item">Item</a>
        </div>
      </div>
    </div>
  `,
  element: (
    <View style={{ marginVertical: 200, marginHorizontal: 400, minWidth: 200 }}>
      <Dropdown
        direction={direction}
        display="static"
        visible
        testID="dropdown"
        style={{ alignItems: 'flex-start' }}
      >
        <Button caret={{ direction }} testID="toggle">
          <Text>Menu</Text>
        </Button>
        <Dropdown.Menu {...props} testID="menu">
          <Dropdown.Item testID="item">
            <Text>Item</Text>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </View>
  ),
});

const item = (
  name: string,
  className: string,
  props: React.ComponentProps<typeof Dropdown.Item>,
  states: Case['states'],
): Case => ({
  name,
  states,
  html: `
    <div class="dropdown-menu show" style="position: static; border: 0; padding: 0">
      <a class="dropdown-item ${className}" href="#" data-testid="item">Text</a>
    </div>
  `,
  element: (
    <Dropdown>
      <Dropdown.Item {...props} testID="item">
        <Text>Text</Text>
      </Dropdown.Item>
    </Dropdown>
  ),
});

const caret = (direction: Direction, isFirst = false): Case => ({
  name: `dropdown-toggle (${direction})`,
  inline: true,
  html: `
    <div class="drop${direction}">
      <button class="btn btn-primary dropdown-toggle" data-testid-${
        isFirst ? 'before' : 'after'
      }="caret">Text</button>
    </div>
  `,
  element: (
    <Button caret={{ direction }} testID="toggle">
      <Text>Text</Text>
    </Button>
  ),
  parts: { caret: isFirst ? 'toggle/0' : 'toggle/2' },
});

const file: CaseFile = {
  cases: [
    menu('dropdown-menu', '', 'down'),
    menu('dropdown-menu (up)', '', 'up'),
    menu('dropdown-menu (start)', '', 'start'),
    menu('dropdown-menu (end)', '', 'end'),
    // Popper centers the menu, which is not part of the styles.
    ...(['up', 'down'] as const).map((direction): Case => ({
      name: `drop${direction}-center`,
      html: `
        <div class="drop${direction}-center" data-testid="dropdown">
          <button class="btn btn-primary">Menu</button>
        </div>
      `,
      element: (
        <Dropdown direction={direction} center testID="dropdown">
          <Button>
            <Text>Menu</Text>
          </Button>
        </Dropdown>
      ),
    })),
    menu('dropdown-menu-end', 'dropdown-menu-end', 'down', { end: true }),
    ...breakpoints.flatMap((breakpoint) => [
      menu(
        `dropdown-menu-${breakpoint}-end`,
        `dropdown-menu-${breakpoint}-end`,
        'down',
        { end: breakpoint },
        [getPrevious(breakpoint), breakpoint],
      ),
      menu(
        `dropdown-menu-${breakpoint}-start`,
        `dropdown-menu-end dropdown-menu-${breakpoint}-start`,
        'down',
        { end: true, start: breakpoint },
        [getPrevious(breakpoint), breakpoint],
      ),
    ]),
    item('dropdown-item', '', {}, ['hover', 'focus', 'active']),
    item('dropdown-item.active', 'active', { active: true }, [
      'hover',
      'focus',
    ]),
    item('dropdown-item.disabled', 'disabled', { disabled: true }, []),
    {
      name: 'dropdown-menu content',
      html: `
        <div class="dropdown-menu show" style="position: static; border: 0; padding: 0">
          <h6 class="dropdown-header" data-testid="header">Header</h6>
          <span class="dropdown-item-text" data-testid="text">Text</span>
          <hr class="dropdown-divider" data-testid="divider">
        </div>
      `,
      element: (
        <>
          <Dropdown.Header testID="header">Header</Dropdown.Header>
          <Dropdown.ItemText testID="text">Text</Dropdown.ItemText>
          <Dropdown.Divider testID="divider" />
        </>
      ),
    },
    caret('down'),
    caret('up'),
    caret('end'),
    caret('start', true),
  ],
  nativeDifferences: [nativeDropdownDifference],
};

export default file;
