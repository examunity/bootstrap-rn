import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function BackgroundBody() {
  return (
    <View styleName="gap-2">
      <View styleName="bg-body p-3">
        <Text>body</Text>
      </View>
      <View styleName="bg-body-secondary p-3">
        <Text>body-secondary</Text>
      </View>
      <View styleName="bg-body-tertiary p-3">
        <Text>body-tertiary</Text>
      </View>
    </View>
  );
}
