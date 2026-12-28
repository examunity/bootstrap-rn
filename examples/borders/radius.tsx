import React from 'react';
import { Text, View } from 'bootstrap-rn';

const SHAPES = [
  'rounded-0',
  'rounded-1',
  'rounded',
  'rounded-3',
  'rounded-4',
  'rounded-5',
  'rounded-pill',
  'rounded-top',
  'rounded-end',
  'rounded-bottom',
  'rounded-start',
];

export default function BordersRadius() {
  return (
    <View styleName="flex-row flex-wrap gap-3">
      {SHAPES.map((shape) => (
        <View key={shape} styleName={`${shape} bg-body-secondary px-4 py-3`}>
          <Text>{shape}</Text>
        </View>
      ))}
    </View>
  );
}
