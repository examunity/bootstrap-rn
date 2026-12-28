import React, { useState } from 'react';
import { Button, Text, View } from 'bootstrap-rn';

export default function InteractionsPointerEvents() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Text styleName="mb-3">Pressed {count} times</Text>
      <View styleName="flex-row gap-2">
        <Button onPress={() => setCount(count + 1)}>
          <Text>Can be pressed</Text>
        </Button>
        <Button
          styleName="pe-none"
          color="secondary"
          onPress={() => setCount(count + 1)}
        >
          <Text>Ignores presses</Text>
        </Button>
      </View>
    </>
  );
}
