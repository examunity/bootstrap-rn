import React from 'react';
import { Col, Container, Row, Text } from '../../../src';
import type { ColProps, RowProps } from '../../../src';
import type { Viewport } from '../../../src/types';
import { getPrevious, viewports } from '../helpers';
import type { Case, CaseFile } from '../types';

const COLUMNS = Array.from({ length: 12 }, (_, i) => i + 1);

type GridRow = {
  className?: string;
  props?: RowProps;
  cols: [className: string, props: ColProps][];
};

const grid = (
  name: string,
  rows: GridRow[],
  viewport?: Case['viewports'],
): Case => ({
  name,
  viewports: viewport,
  html: `
    <div class="container">
      ${rows
        .map(
          ({ className = '', cols }, i) => `
            <div class="row ${className}" data-testid="row${i}">
              ${cols
                .map(
                  ([colName], j) =>
                    `<div class="${colName}" data-testid="row${i}-col${j}">1</div>`,
                )
                .join('')}
            </div>
          `,
        )
        .join('')}
    </div>
  `,
  element: (
    <Container>
      {rows.map(({ props, cols }, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <Row {...props} key={i} testID={`row${i}`}>
          {cols.map(([, colProps], j) => (
            // eslint-disable-next-line react/no-array-index-key
            <Col {...colProps} key={j} testID={`row${i}-col${j}`}>
              <Text>1</Text>
            </Col>
          ))}
        </Row>
      ))}
    </Container>
  ),
});

const SUFFIXES = {
  xs: '',
  sm: 'Sm',
  md: 'Md',
  lg: 'Lg',
  xl: 'Xl',
  xxl: 'Xxl',
} as const;

const GUTTERS = [0, 1, 2, 3, 4, 5];

// Equal columns, offsets, columns per row and gutters of a breakpoint.
const gridCases = (breakpoint: Viewport): Case[] => {
  const suffix = SUFFIXES[breakpoint];
  const name = breakpoint === 'xs' ? '' : `-${breakpoint}`;
  const names =
    breakpoint === 'xs' ? undefined : [getPrevious(breakpoint), breakpoint];
  const col: [string, ColProps] = [`col${name}`, { [`size${suffix}`]: true }];
  const offsets = breakpoint === 'xs' ? COLUMNS : [0, ...COLUMNS];

  return [
    grid(`col${name}`, [{ cols: [col, col, ['col-3', { size: 3 }]] }], names),
    grid(
      `offset${name}`,
      offsets.slice(0, -1).map((offset) => ({
        cols: [
          [
            `col-1 offset${name}-${offset}`,
            { size: 1, [`offset${suffix}`]: offset },
          ],
        ],
      })),
      names,
    ),
    grid(
      `row-cols${name}`,
      (['auto', 1, 2, 3, 4, 5, 6] as const).map((cols) => ({
        className: `row-cols${name}-${cols}`,
        props: { [`cols${suffix}`]: cols },
        cols: [
          ['col', {}],
          ['col', {}],
        ],
      })),
      names,
    ),
    grid(
      `gutters${name}`,
      GUTTERS.flatMap((gutter) =>
        (
          [
            ['g', 'gutter'],
            ['gx', 'gutterX'],
            ['gy', 'gutterY'],
          ] as const
        ).map(([className, prop]): GridRow => ({
          className: `${className}${name}-${gutter}`,
          props: { [`${prop}${suffix}`]: gutter },
          cols: [
            ['col-6', { size: 6 }],
            ['col-6', { size: 6 }],
          ],
        })),
      ),
      names,
    ),
  ];
};

// Rows that are taller than their columns, with one and two lines.
const alignment = (
  value: 'flex-start' | 'center' | 'flex-end' | 'stretch',
): Case => ({
  name: `row (align-items: ${value})`,
  html: `
    <div class="container">
      <div class="row" style="min-height: 200px; align-items: ${value}" data-testid="row">
        <div class="col-6" data-testid="col1">1</div>
        <div class="col-6" data-testid="col2">2</div>
      </div>
      <div class="row" style="min-height: 200px; align-items: ${value}">
        <div class="col-6" data-testid="line1">1</div>
        <div class="col-12" data-testid="line2">2</div>
      </div>
    </div>
  `,
  element: (
    <Container>
      <Row style={{ minHeight: 200, alignItems: value }} testID="row">
        <Col size={6} testID="col1">
          <Text>1</Text>
        </Col>
        <Col size={6} testID="col2">
          <Text>2</Text>
        </Col>
      </Row>
      <Row style={{ minHeight: 200, alignItems: value }}>
        <Col size={6} testID="line1">
          <Text>1</Text>
        </Col>
        <Col size={12} testID="line2">
          <Text>2</Text>
        </Col>
      </Row>
    </Container>
  ),
});

const file: CaseFile = {
  cases: [
    ...viewports.flatMap(gridCases),
    ...(['flex-start', 'center', 'flex-end', 'stretch'] as const).map(
      alignment,
    ),
  ],
};

export default file;
