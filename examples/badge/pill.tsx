import React from 'react';
import { Badge, Text, View } from 'bootstrap-rn';

export default function BadgePill() {
  return (
    <View styleName="flex-row flex-wrap gap-2">
      <Badge styleName="bg-primary rounded-pill">
        <Text>Primary</Text>
      </Badge>
      <Badge styleName="bg-success rounded-pill">
        <Text>Success</Text>
      </Badge>
      <Badge styleName="bg-danger rounded-pill">
        <Text>Danger</Text>
      </Badge>
    </View>
  );
}
