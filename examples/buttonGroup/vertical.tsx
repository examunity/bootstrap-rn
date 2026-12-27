import React from 'react';
import { Button, ButtonGroup, Text, View } from 'bootstrap-rn';

export default function ButtonGroupVertical() {
  return (
    <View styleName="flex-row">
      <ButtonGroup vertical>
        <Button>
          <Text>Top</Text>
        </Button>
        <Button>
          <Text>Middle button</Text>
        </Button>
        <Button>
          <Text>Bottom</Text>
        </Button>
      </ButtonGroup>
    </View>
  );
}
