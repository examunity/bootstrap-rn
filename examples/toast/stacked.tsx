import React from 'react';
import { Text, Toast, ToastContainer, View } from 'bootstrap-rn';

export default function ToastStacked() {
  return (
    <View style={{ height: 220 }} styleName="bg-body-secondary">
      <ToastContainer styleName="bottom-0 end-0 p-3">
        <Toast>
          <Toast.Header>
            <Text bold>First</Text>
          </Toast.Header>
          <Toast.Body>
            <Text>This is a toast message.</Text>
          </Toast.Body>
        </Toast>
        <Toast>
          <Toast.Header>
            <Text bold>Second</Text>
          </Toast.Header>
          <Toast.Body>
            <Text>Toasts are stacked with a gap.</Text>
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </View>
  );
}
