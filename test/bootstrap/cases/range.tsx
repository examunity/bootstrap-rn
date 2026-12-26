import React from 'react';
import { Range } from '../../../src';
import type { Case, CaseFile } from '../types';

// The styles of the track and the thumb can't be read from the browser.
const PROPERTIES = {
  range: ['width', 'height', 'background-color', 'padding-left', 'padding-top'],
};

const file: CaseFile = {
  cases: [false, true].map((disabled): Case => ({
    name: `form-range${disabled ? ':disabled' : ''}`,
    html: `<div style="display: flex"><input type="range" class="form-range" ${
      disabled ? 'disabled' : ''
    } data-testid="range"></div>`,
    properties: PROPERTIES,
    element: <Range disabled={disabled} testID="range" />,
  })),
};

export default file;
