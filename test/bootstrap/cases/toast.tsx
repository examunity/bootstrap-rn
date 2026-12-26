import React from 'react';
import { Text, Toast, ToastContainer } from '../../../src';
import { nativeShadowDifference } from '../helpers';
import type { CaseFile } from '../types';

const file: CaseFile = {
  cases: [
    {
      name: 'toast',
      viewports: ['xs', 'xl'],
      html: `
        <div class="toast show" data-testid="toast">
          <div class="toast-header" data-testid="header">
            <span class="me-auto" data-testid="title">Title</span>
          </div>
          <div class="toast-body" data-testid="body">Body</div>
        </div>
      `,
      element: (
        <Toast testID="toast">
          <Toast.Header testID="header">
            <Text styleName="me-auto" testID="title">
              Title
            </Text>
          </Toast.Header>
          <Toast.Body testID="body">
            <Text>Body</Text>
          </Toast.Body>
        </Toast>
      ),
    },
    {
      name: 'toast-container',
      html: `
        <div class="toast-container" data-testid="container">
          <div class="toast show" data-testid="first">First</div>
          <div class="toast show" data-testid="second">Second</div>
        </div>
      `,
      element: (
        <ToastContainer testID="container">
          <Toast testID="first">
            <Text>First</Text>
          </Toast>
          <Toast testID="second">
            <Text>Second</Text>
          </Toast>
        </ToastContainer>
      ),
    },
  ],
  nativeDifferences: [nativeShadowDifference],
};

export default file;
