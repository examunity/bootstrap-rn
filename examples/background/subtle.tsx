import React from 'react';
import { Text, View } from 'bootstrap-rn';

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

export default function BackgroundSubtle() {
  return (
    <View styleName="gap-2">
      {COLORS.map((color) => (
        <View key={color} styleName={`bg-${color}-subtle p-3`}>
          <Text styleName={`text-${color}-emphasis`}>{color}</Text>
        </View>
      ))}
    </View>
  );
}
