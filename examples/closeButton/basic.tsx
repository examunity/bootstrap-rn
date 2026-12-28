import React from 'react';
import { CloseButton, View } from 'bootstrap-rn';

export default function CloseButtonBasic() {
  return (
    <View styleName="flex-row gap-3">
      <CloseButton aria-label="Close" />
      <CloseButton disabled aria-label="Close" />
    </View>
  );
}
