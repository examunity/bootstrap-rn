import React from 'react';
import { Button, Text, View } from 'bootstrap-rn';

export default function ButtonToggle() {
  return (
    <View styleName="flex-row">
      <Button toggle={Button}>
        <Text>Toggle button</Text>
      </Button>
    </View>
  );
}
