import React from 'react';
import { Text, View } from 'bootstrap-rn';

const VALUES = ['start', 'center', 'end', 'between', 'around', 'evenly'];

export default function FlexJustifyContent() {
  return (
    <View styleName="gap-3">
      {VALUES.map((value) => (
        <View
          key={value}
          styleName={`justify-content-${value} flex-row bg-body-secondary`}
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
