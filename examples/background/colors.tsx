import React from 'react';
import { View } from 'bootstrap-rn';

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

export default function BackgroundColors() {
  return (
    <View styleName="gap-2">
      {COLORS.map((color) => (
        <View key={color} styleName={`bg-${color} p-3`} />
      ))}
    </View>
  );
}
