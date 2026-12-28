import React from 'react';
import { Spinner, View } from 'bootstrap-rn';

export default function SpinnerSmall() {
  return (
    <View styleName="flex-row gap-2">
      <Spinner size="sm" />
      <Spinner size="sm" variant="grow" />
    </View>
  );
}
