import React from 'react';
import { Spinner } from '../../../src';
import type { SpinnerProps } from '../../../src';
import { borderRadii, colors } from '../helpers';
import type { Case, CaseFile } from '../types';

const spinner = (className: string, props: SpinnerProps): Case => ({
  name: className,
  inline: true,
  html: `<div class="${className}" data-testid="spinner"></div>`,
  element: <Spinner {...props} testID="spinner" />,
});

const file: CaseFile = {
  cases: (['border', 'grow'] as const).flatMap((variant) => [
    spinner(`spinner-${variant}`, { variant }),
    spinner(`spinner-${variant} spinner-${variant}-sm`, {
      variant,
      size: 'sm',
    }),
    ...colors.map((color) =>
      spinner(`spinner-${variant} text-${color}`, { variant, color }),
    ),
  ]),
  differences: [
    {
      property: borderRadii,
      reason: 'Not all supported React Native versions have percentage radii.',
    },
    {
      property: 'border-right-color',
      cases: /^spinner-border/,
      reason:
        'Workaround for https://github.com/facebook/react-native/issues/34722.',
    },
    {
      property: 'opacity',
      cases: /^spinner-grow/,
      reason: 'The animation runs with JavaScript.',
    },
  ],
};

export default file;
