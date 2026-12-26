import React from 'react';
import { Alert, CloseButton, Paragraph, Text } from '../../../src';
import { closeDifference, colors } from '../helpers';
import type { Case, CaseFile } from '../types';

const file: CaseFile = {
  cases: [
    ...colors.map((color): Case => ({
      name: `alert-${color}`,
      html: `<div class="alert alert-${color}" data-testid="alert">Text</div>`,
      element: (
        <Alert color={color} testID="alert">
          <Text>Text</Text>
        </Alert>
      ),
    })),
    ...colors.map((color): Case => ({
      name: `alert-link (${color})`,
      states: ['hover'],
      html: `
      <div class="alert alert-${color}" style="display: flex">
        <a class="alert-link" href="#" data-testid="link">link</a>
      </div>
    `,
      element: (
        <Alert color={color} style={{ flexDirection: 'row' }}>
          <Alert.Link testID="link">link</Alert.Link>
        </Alert>
      ),
    })),
    {
      name: 'alert-heading',
      html: `
      <div class="alert alert-success" data-testid="alert">
        <h4 class="alert-heading" data-testid="heading">Heading</h4>
        <p class="mb-0" data-testid="text">Text</p>
      </div>
    `,
      element: (
        <Alert color="success" testID="alert">
          <Alert.Heading testID="heading">Heading</Alert.Heading>
          <Paragraph styleName="mb-0" testID="text">
            Text
          </Paragraph>
        </Alert>
      ),
    },
    {
      name: 'alert-dismissible',
      html: `
      <div class="alert alert-warning alert-dismissible" data-testid="alert">
        <span>Text</span>
        <button class="btn-close" data-testid="close"></button>
      </div>
    `,
      element: (
        <Alert color="warning" dismissible testID="alert">
          <Text>Text</Text>
          <CloseButton testID="close" />
        </Alert>
      ),
    },
  ],
  differences: [closeDifference],
};

export default file;
