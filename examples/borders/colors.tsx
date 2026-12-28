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

export default function BordersColors() {
  return (
    <View styleName="flex-row flex-wrap gap-3">
      {COLORS.map((color) => (
        <View key={color} styleName={`border border-${color} p-3`}>
          <Text>{color}</Text>
        </View>
      ))}
    </View>
  );
}
