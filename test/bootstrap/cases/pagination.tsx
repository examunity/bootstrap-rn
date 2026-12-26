import React from 'react';
import { Pagination, Text } from '../../../src';
import type { CaseFile } from '../types';

const file: CaseFile = {
  cases: [
    {
      name: 'pagination',
      states: ['hover'],
      html: `
        <ul class="pagination" data-testid="pagination">
          <li class="page-item"><a class="page-link" data-testid="first">First</a></li>
          <li class="page-item active"><a class="page-link" data-testid="active">Active</a></li>
          <li class="page-item disabled"><a class="page-link" data-testid="last">Last</a></li>
        </ul>
      `,
      element: (
        <Pagination testID="pagination">
          <Pagination.Item testID="first">
            <Text>First</Text>
          </Pagination.Item>
          <Pagination.Item active testID="active">
            <Text>Active</Text>
          </Pagination.Item>
          <Pagination.Item disabled testID="last">
            <Text>Last</Text>
          </Pagination.Item>
        </Pagination>
      ),
    },
    {
      name: 'page-link',
      inline: true,
      states: ['hover'],
      html: `
        <ul class="pagination">
          <li class="page-item"><a class="page-link" data-testid="link">Link</a></li>
        </ul>
      `,
      element: (
        <Pagination>
          <Pagination.Item testID="link">
            <Text>Link</Text>
          </Pagination.Item>
        </Pagination>
      ),
    },
  ],
  differences: [
    {
      property: 'color',
      states: ['hover'],
      reason:
        'Pagination.Item is a View, which can not change the color of its texts.',
    },
  ],
};

export default file;
