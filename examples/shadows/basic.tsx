import React from 'react';
import { Text, View } from 'bootstrap-rn';

const SHADOWS = ['shadow-none', 'shadow-sm', 'shadow', 'shadow-lg'];

export default function ShadowsBasic() {
  return (
    <View styleName="gap-4 p-2">
      {SHADOWS.map((shadow) => (
        <View key={shadow} styleName={`${shadow} bg-body rounded p-3`}>
          <Text>{shadow}</Text>
        </View>
      ))}
    </View>
  );
}
