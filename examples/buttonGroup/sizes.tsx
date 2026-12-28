import React from 'react';
import { Button, ButtonGroup, Text, View } from 'bootstrap-rn';

export default function ButtonGroupSizes() {
  return (
    <View styleName="align-items-start gap-3">
      <ButtonGroup size="sm">
        <Button>
          <Text>Left</Text>
        </Button>
        <Button>
          <Text>Middle</Text>
        </Button>
        <Button>
          <Text>Right</Text>
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button>
          <Text>Left</Text>
        </Button>
        <Button>
          <Text>Middle</Text>
        </Button>
        <Button>
          <Text>Right</Text>
        </Button>
      </ButtonGroup>
      <ButtonGroup size="lg">
        <Button>
          <Text>Left</Text>
        </Button>
        <Button>
          <Text>Middle</Text>
        </Button>
        <Button>
          <Text>Right</Text>
        </Button>
      </ButtonGroup>
    </View>
  );
}
