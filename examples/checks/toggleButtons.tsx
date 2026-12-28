import React, { useState } from 'react';
import { Button, ButtonGroup, Text, View } from 'bootstrap-rn';

const SIZES = ['Small', 'Medium', 'Large'];

export default function ChecksToggleButtons() {
  const [size, setSize] = useState('Small');

  return (
    <View styleName="flex-row">
      <ButtonGroup>
        {SIZES.map((value) => (
          <Button
            key={value}
            outline
            active={value === size}
            onPress={() => setSize(value)}
          >
            <Text>{value}</Text>
          </Button>
        ))}
      </ButtonGroup>
    </View>
  );
}
