import React from 'react';
import { Text } from 'bootstrap-rn';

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

export default function ColorsTheme() {
  return COLORS.map((color) => (
    <Text key={color} styleName={`text-${color}`}>
      text-{color}
    </Text>
  ));
}
