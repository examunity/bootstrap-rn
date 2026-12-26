import React from 'react';
import { Placeholder, Placeholders, Text } from '../../../src';
import type { Case, CaseFile } from '../types';

const placeholder = (size?: 'xs' | 'sm' | 'lg'): Case => ({
  name: `placeholder${size ? `-${size}` : ''}`,
  html: `
    <div style="display: flex">
      <span class="placeholder ${size ? `placeholder-${size}` : ''} w-50" data-testid="placeholder"></span>
    </div>
  `,
  element: <Placeholder size={size} styleName="w-50" testID="placeholder" />,
});

const file: CaseFile = {
  cases: [
    placeholder(),
    placeholder('xs'),
    placeholder('sm'),
    placeholder('lg'),
    ...(['glow', 'wave'] as const).map((animation): Case => ({
      name: `placeholder-${animation}`,
      html: `<div class="placeholder-${animation}" data-testid="placeholders">Text</div>`,
      element: (
        <Placeholders animation={animation} testID="placeholders">
          <Text>Text</Text>
        </Placeholders>
      ),
    })),
  ],
  differences: [
    {
      property: ['margin-top', 'margin-bottom', 'y'],
      part: /^placeholder$/,
      reason:
        'Bootstrap aligns the placeholder in a line of text. Here it is a block with the space of the line as margin.',
    },
  ],
};

export default file;
