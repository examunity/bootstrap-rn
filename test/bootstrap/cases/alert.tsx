import React from 'react';
import { Alert, Text } from '../../../src';
import { colors } from '../helpers';
import type { CaseFile } from '../types';

const file: CaseFile = {
  cases: colors.map((color) => ({
    name: `alert-${color}`,
    html: `<div class="alert alert-${color}" data-testid="alert">Text</div>`,
    element: (
      <Alert color={color} testID="alert">
        <Text>Text</Text>
      </Alert>
    ),
  })),
};

export default file;
