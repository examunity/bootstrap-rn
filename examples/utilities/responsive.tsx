import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function UtilitiesResponsive() {
  return (
    <View styleName="flex-column flex-sm-row gap-2">
      <View styleName="border p-2">
        <Text>First</Text>
      </View>
      <View styleName="border p-2">
        <Text>Second</Text>
      </View>
    </View>
  );
}
