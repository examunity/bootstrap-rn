import React from 'react';
import { Button, ButtonGroup, Text, View } from 'bootstrap-rn';

export default function ButtonGroupOutline() {
  return (
    <View styleName="flex-row">
      <ButtonGroup>
        <Button outline>
          <Text>Left</Text>
        </Button>
        <Button outline>
          <Text>Middle</Text>
        </Button>
        <Button outline>
          <Text>Right</Text>
        </Button>
      </ButtonGroup>
    </View>
  );
}
