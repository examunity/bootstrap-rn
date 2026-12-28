import React from 'react';
import { Text, View } from 'bootstrap-rn';

const VALUES = ['start', 'center', 'end', 'stretch'];

export default function FlexAlignItems() {
  return (
    <View styleName="gap-3">
      {VALUES.map((value) => (
        <View
          key={value}
          styleName={`align-items-${value} flex-row bg-body-secondary`}
          style={{ height: 80 }}
        >
          <View styleName="border p-2">
            <Text>{value}</Text>
          </View>
          <View styleName="border p-2">
            <Text>{value}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}
