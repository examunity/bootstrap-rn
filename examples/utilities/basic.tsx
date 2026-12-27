import React from 'react';
import { Text, View } from 'bootstrap-rn';

export default function UtilitiesBasic() {
  return (
    <View styleName="flex-row align-items-center gap-3 rounded bg-body-secondary p-3">
      <Text styleName="fw-bold text-primary">Bold and primary</Text>
      <Text styleName="text-uppercase opacity-50">Uppercase</Text>
    </View>
  );
}
