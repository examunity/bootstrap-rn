import React, { useState } from 'react';
import { Button, CloseButton, Text, Toast } from 'bootstrap-rn';

export default function ToastDismissible() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return (
      <Button onPress={() => setVisible(true)}>
        <Text>Show toast</Text>
      </Button>
    );
  }

  return (
    <Toast>
      <Toast.Header>
        <Text bold styleName="me-auto">
          Title
        </Text>
        <CloseButton onPress={() => setVisible(false)} aria-label="Close" />
      </Toast.Header>
      <Toast.Body>
        <Text>Press the button to close this toast.</Text>
      </Toast.Body>
    </Toast>
  );
}
