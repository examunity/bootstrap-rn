import React from 'react';
import { Spinner, View } from 'bootstrap-rn';

const COLORS = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'light',
  'dark',
] as const;

export default function SpinnerBorder() {
  return (
    <View styleName="flex-row flex-wrap gap-2">
      <Spinner />
      {COLORS.map((color) => (
        <Spinner key={color} color={color} />
      ))}
    </View>
  );
}
