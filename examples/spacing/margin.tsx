import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function SpacingMargin() {
  return (
    <View styleName="bg-body-secondary">
      <View styleName="border mb-3">
        <Text>mb-3</Text>
      </View>
      <View styleName="border ms-5">
        <Text>ms-5</Text>
      </View>
      <View styleName="border mx-4 my-2">
        <Text>mx-4 my-2</Text>
      </View>
      <View styleName="border mx-auto" style={{ width: 120 }}>
        <Text>mx-auto</Text>
      </View>
    </View>
  );
}
