import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function FlexGrow() {
  return (
    <View styleName="gap-3">
      <View styleName="flex-row">
        <View styleName="border flex-grow-1 p-2">
          <Text>Remaining space</Text>
        </View>
        <View styleName="border p-2">
          <Text>Content</Text>
        </View>
      </View>
      <View styleName="flex-row">
        <View styleName="border flex-fill p-2">
          <Text>Fill</Text>
        </View>
        <View styleName="border flex-fill p-2">
          <Text>Fill</Text>
        </View>
      </View>
    </View>
  );
}
