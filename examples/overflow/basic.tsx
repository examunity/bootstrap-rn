import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function OverflowBasic() {
  return (
    <View styleName="flex-row gap-5 pb-4">
      {['hidden', 'visible'].map((value) => (
        <View
          key={value}
          styleName={`overflow-${value} border border-primary`}
          style={{ width: 80, height: 40 }}
        >
          <View
            styleName="bg-primary-subtle"
            style={{ width: 110, height: 60 }}
          >
            <Text>{value}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}
