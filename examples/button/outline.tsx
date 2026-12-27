import React from 'react';
import { Button, Text, View } from 'bootstrap-rn';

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

export default function ButtonOutline() {
  return (
    <View styleName="flex-row flex-wrap gap-2">
      {COLORS.map((color) => (
        <Button key={color} color={color} outline>
          <Text>{color}</Text>
        </Button>
      ))}
    </View>
  );
}
