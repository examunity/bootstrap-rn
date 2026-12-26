import React from 'react';
import { Table, Text } from '../../../src';
import type { TableProps } from '../../../src';
import { breakpoints, colors, getPrevious, sides } from '../helpers';
import type { Case, CaseFile } from '../types';

const getBorder = (side: string) =>
  ['width', 'color', 'style'].map((name) => `border-${side}-${name}`);

const table = (
  name: string,
  className: string,
  props: TableProps,
  states?: Case['states'],
): Case => ({
  name,
  states,
  html: `
    <table class="table ${className}" style="table-layout: fixed" data-testid="table">
      <thead>
        <tr>
          <th data-testid="head">Head</th>
          <th data-testid="head-last">Head</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th data-testid="header">Header</th>
          <td data-testid="cell">Cell</td>
        </tr>
        <tr>
          <th data-testid="even-header">Header</th>
          <td data-testid="even-cell">Cell</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <th>Foot</th>
          <td data-testid="foot">Foot</td>
        </tr>
      </tfoot>
    </table>
  `,
  element: (
    <Table {...props} testID="table">
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell testID="head">
            <Text>Head</Text>
          </Table.HeaderCell>
          <Table.HeaderCell testID="head-last">
            <Text>Head</Text>
          </Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.HeaderCell testID="header">
            <Text>Header</Text>
          </Table.HeaderCell>
          <Table.Cell testID="cell">
            <Text>Cell</Text>
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell testID="even-header">
            <Text>Header</Text>
          </Table.HeaderCell>
          <Table.Cell testID="even-cell">
            <Text>Cell</Text>
          </Table.Cell>
        </Table.Row>
      </Table.Body>
      <Table.Foot>
        <Table.Row>
          <Table.HeaderCell>
            <Text>Foot</Text>
          </Table.HeaderCell>
          <Table.Cell testID="foot">
            <Text>Foot</Text>
          </Table.Cell>
        </Table.Row>
      </Table.Foot>
    </Table>
  ),
});

const responsive = (
  breakpoint: (typeof breakpoints)[number] | true,
  viewports?: Case['viewports'],
): Case => {
  const className = `table-responsive${
    breakpoint === true ? '' : `-${breakpoint}`
  }`;

  return {
    name: className,
    viewports,
    html: `
      <div class="${className}">
        <table class="table" style="table-layout: fixed; min-width: 2000px" data-testid="table">
          <tbody><tr><td data-testid="cell">Cell</td></tr></tbody>
        </table>
      </div>
    `,
    element: (
      <Table responsive={breakpoint} style={{ minWidth: 2000 }} testID="table">
        <Table.Body>
          <Table.Row>
            <Table.Cell testID="cell">
              <Text>Cell</Text>
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    ),
  };
};

const caption = (placement: 'top' | 'bottom'): Case => ({
  name: `caption-${placement}`,
  html: `
    <table class="table ${placement === 'top' ? 'caption-top' : ''}">
      <caption data-testid="caption">Caption</caption>
      <tbody><tr><td data-testid="cell">Cell</td></tr></tbody>
    </table>
  `,
  element: (
    <Table caption="Caption" captionPlacement={placement} testID="table">
      <Table.Body>
        <Table.Row>
          <Table.Cell testID="cell">
            <Text>Cell</Text>
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  parts: { caption: placement === 'top' ? 'table/0' : 'table/1' },
});

const file: CaseFile = {
  cases: [
    table('table', '', {}),
    table('table-sm', 'table-sm', { size: 'sm' }),
    table('table-bordered', 'table-bordered', { bordered: true }),
    table('table-borderless', 'table-borderless', { borderless: true }),
    ...[undefined, ...colors].flatMap((color) => {
      const suffix = color ? ` ${color}` : '';
      const className = color ? `table-${color}` : '';

      return [
        table(`table-striped${suffix}`, `table-striped ${className}`, {
          color,
          striped: true,
        }),
        table(
          `table-striped-columns${suffix}`,
          `table-striped-columns ${className}`,
          { color, stripedColumns: true },
        ),
      ];
    }),
    ...[undefined, ...colors].map((color): Case => ({
      name: `table-active ${color ?? ''}`,
      states: ['hover'],
      html: `
        <table class="table table-hover" style="table-layout: fixed">
          <tbody>
            <tr class="${color ? `table-${color}` : ''}">
              <td data-testid="cell">Cell</td>
              <td class="table-active" data-testid="active">Active</td>
            </tr>
            <tr class="table-active"><td data-testid="row">Row</td><td></td></tr>
          </tbody>
        </table>
      `,
      element: (
        <Table hover>
          <Table.Body>
            <Table.Row color={color}>
              <Table.Cell testID="cell">
                <Text>Cell</Text>
              </Table.Cell>
              <Table.Cell active testID="active">
                <Text>Active</Text>
              </Table.Cell>
            </Table.Row>
            <Table.Row active>
              <Table.Cell testID="row">
                <Text>Row</Text>
              </Table.Cell>
              <Table.Cell />
            </Table.Row>
          </Table.Body>
        </Table>
      ),
    })),
    {
      name: 'table-group-divider',
      html: `
        <table class="table" style="table-layout: fixed">
          <thead><tr><th>Head</th></tr></thead>
          <tbody class="table-group-divider" data-testid="body">
            <tr><td data-testid="cell">Cell</td></tr>
          </tbody>
        </table>
      `,
      element: (
        <Table>
          <Table.Head>
            <Table.Row>
              <Table.HeaderCell>
                <Text>Head</Text>
              </Table.HeaderCell>
            </Table.Row>
          </Table.Head>
          <Table.Body divider testID="body">
            <Table.Row>
              <Table.Cell testID="cell">
                <Text>Cell</Text>
              </Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table>
      ),
    },
    responsive(true),
    ...breakpoints.map((breakpoint) =>
      responsive(breakpoint, [getPrevious(breakpoint), breakpoint]),
    ),
    caption('top'),
    caption('bottom'),
  ],
  differences: [
    {
      property: [...sides.flatMap(getBorder), 'width', 'height', 'x', 'y'],
      cases: /^table-(bordered|group-divider)$/,
      reason:
        'React Native can not collapse borders, so every border belongs to only one element.',
    },
    {
      property: 'margin-top',
      cases: /^table-group-divider$/,
      part: /^body$/,
      reason: 'Covers the border of the row above, see above.',
    },
  ],
};

export default file;
