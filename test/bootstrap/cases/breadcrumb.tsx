import React from 'react';
import { Breadcrumb, Text } from '../../../src';
import type { CaseFile } from '../types';

const file: CaseFile = {
  cases: [
    {
      name: 'breadcrumb',
      html: `
        <ol class="breadcrumb" data-testid="breadcrumb">
          <li class="breadcrumb-item" data-testid="first">First</li>
          <li class="breadcrumb-item" data-testid="second" data-testid-before="divider">Second</li>
          <li class="breadcrumb-item active" data-testid="active">Active</li>
        </ol>
      `,
      element: (
        <Breadcrumb testID="breadcrumb">
          <Breadcrumb.Item testID="first">
            <Text>First</Text>
          </Breadcrumb.Item>
          <Breadcrumb.Item testID="second">
            <Text>Second</Text>
          </Breadcrumb.Item>
          <Breadcrumb.Item active testID="active">
            <Text>Active</Text>
          </Breadcrumb.Item>
        </Breadcrumb>
      ),
      parts: { divider: 'second/0' },
    },
  ],
  differences: [
    {
      property: 'color',
      part: /^second$/,
      reason:
        'The divider is an element in bootstrap-rn, so it is the first text of the item.',
    },
  ],
};

export default file;
