import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function SizingHeight() {
  return (
    <View styleName="flex-row gap-2 border" style={{ height: 140 }}>
      {[25, 50, 75, 100].map((value) => (
        <View key={value} styleName={`h-${value} bg-body-secondary p-2`}>
          <Text>h-{value}</Text>
        </View>
      ))}
    </View>
  );
}
