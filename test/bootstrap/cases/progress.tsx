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
    {
      name: 'progress-stacked',
      html: `
        <div class="progress-stacked" data-testid="progress">
          <div class="progress" style="width: 25%">
            <div class="progress-bar" data-testid="first">25%</div>
          </div>
          <div class="progress" style="width: 50%">
            <div class="progress-bar" data-testid="second">50%</div>
          </div>
        </div>
      `,
      element: (
        <Progress testID="progress">
          <Progress.Bar value={25} testID="first">
            25%
          </Progress.Bar>
          <Progress.Bar value={50} testID="second">
            50%
          </Progress.Bar>
        </Progress>
      ),
    },
    {
      // The stripes are a separate element in bootstrap-rn.
      name: 'progress-bar-striped',
      html: `
        <div class="progress">
          <div class="progress-bar progress-bar-striped progress-bar-animated" style="width: 25%" data-testid="bar">25%</div>
        </div>
      `,
      element: (
        <Progress>
          <Progress.Bar striped animated value={25} testID="bar">
            25%
          </Progress.Bar>
        </Progress>
      ),
    },
  ],
};

export default file;
