import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function BordersWidth() {
  return (
    <View styleName="flex-row flex-wrap gap-3">
      {[1, 2, 3, 4, 5].map((width) => (
        <View key={width} styleName={`border border-${width} p-3`}>
          <Text>{width}</Text>
        </View>
      ))}
    </View>
  );
}
