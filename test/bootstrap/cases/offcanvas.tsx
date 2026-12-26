import React from 'react';
import { CloseButton, Offcanvas, Text } from '../../../src';
import { borderColors, closeDifference } from '../helpers';
import type { Case, CaseFile } from '../types';

const placements = ['start', 'end', 'top', 'bottom'] as const;

const file: CaseFile = {
  cases: placements.map((placement): Case => ({
    name: `offcanvas-${placement}`,
    viewports: ['xs', 'xl'],
    html: `
        <div class="offcanvas-backdrop show" data-testid="backdrop"></div>
        <div class="offcanvas offcanvas-${placement} show" data-testid="offcanvas">
          <div class="offcanvas-header" data-testid="header">
            <h5 class="offcanvas-title" data-testid="title">Title</h5>
            <button class="btn-close" data-testid="close"></button>
          </div>
          <div class="offcanvas-body">
            <div data-testid="text">Text</div>
          </div>
        </div>
      `,
    element: (
      <Offcanvas placement={placement} visible testID="offcanvas">
        <Offcanvas.Header testID="header">
          <Offcanvas.Title testID="title">Title</Offcanvas.Title>
          <CloseButton testID="close" />
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Text testID="text">Text</Text>
        </Offcanvas.Body>
      </Offcanvas>
    ),
    parts: { backdrop: 'offcanvas/-1/-1' },
  })),
  differences: [
    closeDifference,
    {
      property: borderColors,
      part: /^offcanvas$/,
      mode: 'light',
      reason:
        'React Native has no background-clip, so the border is darker instead of transparent to the backdrop.',
    },
    {
      property: ['height', 'y'],
      cases: /^offcanvas-(top|bottom)/,
      reason: 'React Native has no vh unit, so the height is fixed.',
    },
  ],
};

export default file;
