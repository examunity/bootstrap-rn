import React from 'react';
import { Button, Text, View } from 'bootstrap-rn';

export default function ButtonSizes() {
  return (
    <View styleName="flex-row flex-wrap align-items-center gap-2">
      <Button size="sm">
        <Text>Small</Text>
      </Button>
      <Button>
        <Text>Default</Text>
      </Button>
      <Button size="lg">
        <Text>Large</Text>
      </Button>
    </View>
  );
}
