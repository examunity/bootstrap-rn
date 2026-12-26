import React from 'react';
import { Badge } from '../../../src';
import type { CaseFile } from '../types';

const file: CaseFile = {
  cases: [
    {
      name: 'badge',
      inline: true,
      html: `<span class="badge bg-primary" data-testid="badge">Text</span>`,
      element: (
        <Badge styleName="bg-primary" testID="badge">
          Text
        </Badge>
      ),
    },
  ],
};

export default file;
