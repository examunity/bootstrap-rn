import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function SpacingGap() {
  return (
    <View
      styleName="flex-row flex-wrap column-gap-4 row-gap-2"
      style={{ width: 180 }}
    >
      <View styleName="border p-2">
        <Text>First</Text>
      </View>
      <View styleName="border p-2">
        <Text>Second</Text>
      </View>
      <View styleName="border p-2">
        <Text>Third</Text>
      </View>
    </View>
  );
}
