import React from 'react';
import { CloseButton } from '../../../src';
import { closeDifference } from '../helpers';
import type { CaseFile } from '../types';

const file: CaseFile = {
  cases: [
    {
      name: 'btn-close',
      inline: true,
      states: ['hover', 'focus'],
      html: `<button class="btn-close" data-testid="close"></button>`,
      element: <CloseButton testID="close" />,
    },
    {
      name: 'btn-close.disabled',
      inline: true,
      html: `<button class="btn-close" disabled data-testid="close"></button>`,
      element: <CloseButton disabled testID="close" />,
    },
  ],
  differences: [closeDifference],
};

export default file;
