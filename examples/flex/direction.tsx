import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function FlexDirection() {
  return (
    <View styleName="gap-3">
      <View styleName="flex-row gap-2">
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
      <View styleName="flex-row-reverse gap-2">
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
      <View styleName="flex-column gap-2">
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
    </View>
  );
}
