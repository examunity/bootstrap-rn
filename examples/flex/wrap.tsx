import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function FlexWrap() {
  return (
    <View styleName="flex-row flex-wrap gap-2">
      {[...Array(12).keys()].map((item) => (
        <View key={item} styleName="border p-2">
          <Text>Item {item + 1}</Text>
        </View>
      ))}
    </View>
  );
}
