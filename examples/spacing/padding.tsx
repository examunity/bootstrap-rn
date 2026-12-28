import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function SpacingPadding() {
  return (
    <View styleName="align-items-start gap-2">
      {[0, 1, 2, 3, 4, 5].map((size) => (
        <View key={size} styleName={`p-${size} bg-primary-subtle`}>
          <View styleName="bg-body">
            <Text>p-{size}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}
