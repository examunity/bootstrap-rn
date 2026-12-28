import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function SizingWidth() {
  return (
    <View styleName="gap-2">
      {[25, 50, 75, 100].map((value) => (
        <View key={value} styleName={`w-${value} bg-body-secondary p-2`}>
          <Text>w-{value}</Text>
        </View>
      ))}
      <View styleName="flex-row">
        <View styleName="w-auto bg-body-secondary p-2">
          <Text>w-auto</Text>
        </View>
      </View>
    </View>
  );
}
