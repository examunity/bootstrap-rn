import React from 'react';
import { Text, Toast } from 'bootstrap-rn';

export default function ToastBasic() {
  return (
    <Toast>
      <Toast.Header>
        <Text bold>Title</Text>
      </Toast.Header>
      <Toast.Body>
        <Text>This is a toast message.</Text>
      </Toast.Body>
    </Toast>
  );
}
