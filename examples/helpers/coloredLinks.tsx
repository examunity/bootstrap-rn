import React from 'react';
import { Link, View } from 'bootstrap-rn';

const COLORS = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'light',
  'dark',
  'body-emphasis',
] as const;

export default function HelpersColoredLinks() {
  return (
    <View styleName="flex-row flex-wrap gap-3">
      {COLORS.map((color) => (
        <Link key={color} color={color}>
          {color}
        </Link>
      ))}
    </View>
  );
}
