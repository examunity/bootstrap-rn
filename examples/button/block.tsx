import React from 'react';
import { Button, Text, View } from 'bootstrap-rn';

export default function ButtonBlock() {
  return (
    <View styleName="gap-2">
      <Button>
        <Text>Full width</Text>
      </Button>
      <Button color="secondary">
        <Text>Full width</Text>
      </Button>
    </View>
  );
}
