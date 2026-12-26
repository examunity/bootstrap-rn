import React from 'react';
import { Progress } from '../../../src';
import type { CaseFile } from '../types';

const file: CaseFile = {
  cases: [
    {
      name: 'progress',
      html: `
        <div class="progress" data-testid="progress">
          <div class="progress-bar" style="width: 25%" data-testid="bar">25%</div>
        </div>
      `,
      element: (
        <Progress testID="progress">
          <Progress.Bar value={25} testID="bar">
            25%
          </Progress.Bar>
        </Progress>
      ),
    },
  ],
};

export default file;
