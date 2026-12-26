import React from 'react';
import { ListGroup, Text } from '../../../src';
import type {
  ListGroupItemActionProps,
  ListGroupItemProps,
  ListGroupProps,
} from '../../../src';
import { breakpoints, colors, getPrevious } from '../helpers';
import type { Case, CaseFile } from '../types';

const ALL: Case['states'] = ['hover', 'focus', 'active'];

const item = (
  name: string,
  className: string,
  props: ListGroupItemProps,
): Case => ({
  name: `list-group-item${name}`,
  html: `
    <ul class="list-group">
      <li class="list-group-item ${className}" data-testid="item">Text</li>
    </ul>
  `,
  element: (
    <ListGroup>
      <ListGroup.Item {...props} testID="item">
        <Text>Text</Text>
      </ListGroup.Item>
    </ListGroup>
  ),
});

const action = (
  name: string,
  className: string,
  props: ListGroupItemActionProps,
  states: Case['states'],
): Case => ({
  name: `list-group-item-action${name}`,
  states,
  html: `
    <div class="list-group">
      <button class="list-group-item list-group-item-action ${className}" data-testid="item">Text</button>
    </div>
  `,
  element: (
    <ListGroup>
      <ListGroup.ItemAction {...props} testID="item">
        <Text>Text</Text>
      </ListGroup.ItemAction>
    </ListGroup>
  ),
});

const list = (name: string, className: string, flush: boolean): Case => ({
  name,
  html: `
    <ul class="list-group ${className}" data-testid="list">
      <li class="list-group-item" data-testid="first">First</li>
      <li class="list-group-item" data-testid="second">Second</li>
      <li class="list-group-item active" data-testid="active">Active</li>
      <li class="list-group-item disabled" data-testid="last">Last</li>
    </ul>
    <div class="list-group ${className}">
      <button class="list-group-item list-group-item-action" data-testid="first-action">First</button>
      <button class="list-group-item list-group-item-action active" data-testid="active-action">Active</button>
      <button class="list-group-item list-group-item-action" data-testid="last-action">Last</button>
    </div>
  `,
  element: (
    <>
      <ListGroup flush={flush} testID="list">
        <ListGroup.Item testID="first">
          <Text>First</Text>
        </ListGroup.Item>
        <ListGroup.Item testID="second">
          <Text>Second</Text>
        </ListGroup.Item>
        <ListGroup.Item active testID="active">
          <Text>Active</Text>
        </ListGroup.Item>
        <ListGroup.Item disabled testID="last">
          <Text>Last</Text>
        </ListGroup.Item>
      </ListGroup>
      <ListGroup flush={flush}>
        <ListGroup.ItemAction testID="first-action">
          <Text>First</Text>
        </ListGroup.ItemAction>
        <ListGroup.ItemAction active testID="active-action">
          <Text>Active</Text>
        </ListGroup.ItemAction>
        <ListGroup.ItemAction testID="last-action">
          <Text>Last</Text>
        </ListGroup.ItemAction>
      </ListGroup>
    </>
  ),
});

const horizontal = (
  breakpoint: ListGroupProps['horizontal'],
  viewports?: Case['viewports'],
): Case => {
  const className = `list-group-horizontal${
    breakpoint === true ? '' : `-${breakpoint}`
  }`;

  return {
    name: className,
    viewports,
    html: `
      <ul class="list-group ${className}" data-testid="list">
        <li class="list-group-item active" data-testid="first">First</li>
        <li class="list-group-item" data-testid="second">Second</li>
        <li class="list-group-item active" data-testid="last">Last</li>
      </ul>
      <div class="list-group ${className}">
        <button class="list-group-item list-group-item-action" data-testid="first-action">First</button>
        <button class="list-group-item list-group-item-action active" data-testid="active-action">Active</button>
        <button class="list-group-item list-group-item-action" data-testid="last-action">Last</button>
      </div>
    `,
    element: (
      <>
        <ListGroup horizontal={breakpoint} testID="list">
          <ListGroup.Item active testID="first">
            <Text>First</Text>
          </ListGroup.Item>
          <ListGroup.Item testID="second">
            <Text>Second</Text>
          </ListGroup.Item>
          <ListGroup.Item active testID="last">
            <Text>Last</Text>
          </ListGroup.Item>
        </ListGroup>
        <ListGroup horizontal={breakpoint}>
          <ListGroup.ItemAction testID="first-action">
            <Text>First</Text>
          </ListGroup.ItemAction>
          <ListGroup.ItemAction active testID="active-action">
            <Text>Active</Text>
          </ListGroup.ItemAction>
          <ListGroup.ItemAction testID="last-action">
            <Text>Last</Text>
          </ListGroup.ItemAction>
        </ListGroup>
      </>
    ),
  };
};

const file: CaseFile = {
  cases: [
    horizontal(true),
    ...breakpoints.map((breakpoint) =>
      horizontal(breakpoint, [getPrevious(breakpoint), breakpoint]),
    ),
    {
      name: 'list-group-numbered',
      html: `
        <ol class="list-group list-group-numbered" data-testid="list">
          <li class="list-group-item" data-testid="first">First</li>
          <li class="list-group-item" data-testid="second">Second</li>
        </ol>
      `,
      element: (
        <ListGroup numbered testID="list">
          <ListGroup.Item testID="first">
            <Text>First</Text>
          </ListGroup.Item>
          <ListGroup.Item testID="second">
            <Text>Second</Text>
          </ListGroup.Item>
        </ListGroup>
      ),
    },
    list('list-group', '', false),
    list('list-group-flush', 'list-group-flush', true),
    action('', '', {}, ALL),
    action('.active', 'active', { active: true }, ALL),
    action('.disabled', 'disabled', { disabled: true }, []),
    ...colors.flatMap((color) => {
      const className = `list-group-item-${color}`;

      return [
        item(`-${color}`, className, { color }),
        item(`-${color}.active`, `${className} active`, {
          color,
          active: true,
        }),
        item(`-${color}.disabled`, `${className} disabled`, {
          color,
          disabled: true,
        }),
        action(`-${color}`, className, { color }, ALL),
        action(
          `-${color}.active`,
          `${className} active`,
          { color, active: true },
          ALL,
        ),
      ];
    }),
  ],
};

export default file;
