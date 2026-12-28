import React from 'react';
import { Text, Toast } from 'bootstrap-rn';

export default function ToastColors() {
  return (
    <Toast styleName="bg-primary border-0">
      <Toast.Body>
        <Text styleName="text-white">This is a toast in a theme color.</Text>
      </Toast.Body>
    </Toast>
  );
}
