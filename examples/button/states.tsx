import React from 'react';
import { Button, Text, View } from 'bootstrap-rn';

export default function ButtonStates() {
  return (
    <View styleName="flex-row flex-wrap gap-2">
      <Button active>
        <Text>Active</Text>
      </Button>
      <Button disabled>
        <Text>Disabled</Text>
      </Button>
    </View>
  );
}
