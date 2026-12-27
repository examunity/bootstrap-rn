import React, { useState } from 'react';
import { Alert, Button, CloseButton, Text } from 'bootstrap-rn';

export default function AlertDismissible() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return (
      <Button onPress={() => setVisible(true)}>
        <Text>Show alert</Text>
      </Button>
    );
  }

  return (
    <Alert color="warning" dismissible>
      <Text>Press the button on the right to close this alert.</Text>
      <CloseButton onPress={() => setVisible(false)} />
    </Alert>
  );
}
