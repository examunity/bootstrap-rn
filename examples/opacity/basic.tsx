import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function OpacityBasic() {
  return (
    <View styleName="flex-row flex-wrap gap-2">
      {[100, 75, 50, 25].map((value) => (
        <View key={value} styleName={`opacity-${value} bg-primary p-3`}>
          <Text styleName="text-white">{value}%</Text>
        </View>
      ))}
    </View>
  );
}
