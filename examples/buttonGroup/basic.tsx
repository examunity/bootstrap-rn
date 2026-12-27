import React from 'react';
import { Button, ButtonGroup, Text, View } from 'bootstrap-rn';

export default function ButtonGroupBasic() {
  return (
    <View styleName="flex-row">
      <ButtonGroup>
        <Button>
          <Text>Left</Text>
        </Button>
        <Button active>
          <Text>Middle</Text>
        </Button>
        <Button>
          <Text>Right</Text>
        </Button>
      </ButtonGroup>
    </View>
  );
}
