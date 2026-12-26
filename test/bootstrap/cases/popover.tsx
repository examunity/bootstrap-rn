import React from 'react';
import { Popover, Text } from '../../../src';
import type { Case, CaseFile } from '../types';

const placements = {
  top: 'top',
  right: 'end',
  bottom: 'bottom',
  left: 'start',
} as const;

const file: CaseFile = {
  cases: Object.entries(placements).map(([placement, className]): Case => ({
    name: `popover-${className}`,
    outsideBody: true,
    html: `
        <div class="popover bs-popover-${className}" style="position: absolute; left: 100px" data-testid="popover">
          <div class="popover-arrow" style="position: absolute" data-testid="arrow" data-testid-before="arrow-before" data-testid-after="arrow-after"></div>
          <h3 class="popover-header" data-testid="header">Header</h3>
          <div class="popover-body" data-testid="body">Body</div>
        </div>
      `,
    element: (
      <Popover
        placement={placement as keyof typeof placements}
        floating
        testID="popover"
        style={{ left: 100 }}
      >
        <Popover.Arrow testID="arrow" />
        <Popover.Header testID="header">Header</Popover.Header>
        <Popover.Body testID="body">
          <Text>Body</Text>
        </Popover.Body>
      </Popover>
    ),
    parts: { 'arrow-before': 'arrow/0', 'arrow-after': 'arrow/1' },
  })),
};

export default file;
