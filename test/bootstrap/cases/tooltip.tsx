import React from 'react';
import { Tooltip } from '../../../src';
import type { Case, CaseFile } from '../types';

const placements = {
  top: 'top',
  right: 'end',
  bottom: 'bottom',
  left: 'start',
} as const;

const file: CaseFile = {
  cases: Object.entries(placements).map(([placement, className]): Case => ({
    name: `tooltip-${className}`,
    outsideBody: true,
    html: `
        <div class="tooltip show bs-tooltip-${className}" style="position: absolute; left: 100px" data-testid="tooltip">
          <div class="tooltip-arrow" style="position: absolute" data-testid="arrow" data-testid-before="arrow-before"></div>
          <div class="tooltip-inner" data-testid="inner">Text</div>
        </div>
      `,
    element: (
      <Tooltip
        placement={placement as keyof typeof placements}
        floating
        testID="tooltip"
        style={{ left: 100 }}
      >
        <Tooltip.Arrow testID="arrow" />
        <Tooltip.Inner testID="inner">Text</Tooltip.Inner>
      </Tooltip>
    ),
    parts: { 'arrow-before': 'arrow/0' },
  })),
};

export default file;
