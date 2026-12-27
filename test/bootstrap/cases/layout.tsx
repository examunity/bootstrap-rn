import React from 'react';
import { Breakpoint, Col, Container, Row, Text, View } from '../../../src';
import type { ColProps, ContainerProps } from '../../../src';
import { breakpoints, getPrevious, viewports } from '../helpers';
import type { Case, CaseFile } from '../types';

const container = (
  className: string,
  fluid: ContainerProps['fluid'],
): Case => ({
  name: className,
  viewports,
  html: `<div class="${className}" data-testid="container">Text</div>`,
  element: (
    <Container fluid={fluid} testID="container">
      <Text>Text</Text>
    </Container>
  ),
});

const COLUMNS = Array.from({ length: 12 }, (_, i) => i + 1);

// The sizes of the first two columns.
const row = (
  name: string,
  classNames: string[],
  props: ColProps[],
  viewport?: Case['viewports'],
): Case => ({
  name,
  viewports: viewport,
  html: `
    <div class="container">
      <div class="row" data-testid="row">
        ${classNames
          .map(
            (className, i) =>
              `<div class="${className}" data-testid="col${i}">1</div>`,
          )
          .join('')}
      </div>
    </div>
  `,
  element: (
    <Container>
      <Row testID="row">
        {props.map((item, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <Col {...item} key={i} testID={`col${i}`}>
            <Text>1</Text>
          </Col>
        ))}
      </Row>
    </Container>
  ),
});

const SIZES = {
  sm: 'sizeSm',
  md: 'sizeMd',
  lg: 'sizeLg',
  xl: 'sizeXl',
  xxl: 'sizeXxl',
} as const;

const ranges = viewports.flatMap((lower, i) =>
  breakpoints
    .filter((upper) => viewports.indexOf(upper) > i)
    .map((upper) => [lower, upper] as const),
);

const file: CaseFile = {
  cases: [
    container('container', undefined),
    container('container-fluid', true),
    ...breakpoints.map((breakpoint) =>
      container(`container-${breakpoint}`, breakpoint),
    ),
    ...COLUMNS.map((size) =>
      row(`col-${size}`, [`col-${size}`, `col-${size}`], [{ size }, { size }]),
    ),
    row(
      'col-auto',
      ['col-auto', 'col-auto'],
      [{ size: 'auto' }, { size: 'auto' }],
    ),
    ...Object.entries(SIZES).flatMap(([key, prop]) => {
      const breakpoint = key as keyof typeof SIZES;
      const names = [getPrevious(breakpoint), breakpoint];

      return [
        ...COLUMNS.map((size) =>
          row(
            `col-${breakpoint}-${size}`,
            [`col-6 col-${breakpoint}-${size}`, 'col-3'],
            [{ size: 6, [prop]: size }, { size: 3 }],
            size === 4 ? names : [breakpoint],
          ),
        ),
        row(
          `col-${breakpoint}-auto`,
          [`col-6 col-${breakpoint}-auto`, 'col-3'],
          [{ size: 6, [prop]: 'auto' }, { size: 3 }],
          names,
        ),
      ];
    }),
    ...breakpoints.map((breakpoint): Case => ({
      name: `media-breakpoint (${breakpoint})`,
      viewports,
      html: `
          <div class="d-none d-${breakpoint}-block"><div data-testid="up">Up</div></div>
          <div class="d-${breakpoint}-none"><div data-testid="down">Down</div></div>
        `,
      element: (
        <>
          <Breakpoint up={breakpoint}>
            <View testID="up">
              <Text>Up</Text>
            </View>
          </Breakpoint>
          <Breakpoint down={breakpoint}>
            <View testID="down">
              <Text>Down</Text>
            </View>
          </Breakpoint>
        </>
      ),
    })),
    ...ranges.map(([lower, upper]): Case => ({
      name: `media-breakpoint-between (${lower}, ${upper})`,
      viewports,
      html: `
          <div class="${lower === 'xs' ? '' : `d-none d-${lower}-block`} d-${upper}-none">
            <div data-testid="between">Between</div>
          </div>
        `,
      element: (
        <Breakpoint between={[lower, upper]}>
          <View testID="between">
            <Text>Between</Text>
          </View>
        </Breakpoint>
      ),
    })),
    {
      name: 'media-breakpoint-up (xs)',
      html: `<div data-testid="up">Up</div>`,
      element: (
        <Breakpoint up="xs">
          <View testID="up">
            <Text>Up</Text>
          </View>
        </Breakpoint>
      ),
    },
  ],
  nativeDifferences: [
    {
      property: 'element',
      cases: /^media-breakpoint(-between)? \(/,
      reason:
        'Children are mounted once they are visible (see Breakpoint.test.tsx).',
    },
  ],
};

export default file;
