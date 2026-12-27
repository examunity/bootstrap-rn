import React from 'react';
import { Alert, Paragraph } from 'bootstrap-rn';

export default function AlertContent() {
  return (
    <Alert color="success">
      <Alert.Heading>Well done!</Alert.Heading>
      <Paragraph styleName="mb-0">
        You read this alert, which has a heading and{' '}
        <Alert.Link>a link</Alert.Link>.
      </Paragraph>
    </Alert>
  );
}
