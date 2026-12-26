import React from 'react';
import { Card, Text } from '../../../src';
import type { CaseFile } from '../types';

const file: CaseFile = {
  cases: [
    {
      name: 'card',
      html: `
        <div class="card" data-testid="card">
          <div class="card-header" data-testid="header">Header</div>
          <div class="card-body" data-testid="body">Body</div>
          <div class="card-footer" data-testid="footer">Footer</div>
        </div>
      `,
      element: (
        <Card testID="card">
          <Card.Header testID="header">
            <Text>Header</Text>
          </Card.Header>
          <Card.Body testID="body">
            <Text>Body</Text>
          </Card.Body>
          <Card.Footer testID="footer">
            <Text>Footer</Text>
          </Card.Footer>
        </Card>
      ),
    },
  ],
};

export default file;
