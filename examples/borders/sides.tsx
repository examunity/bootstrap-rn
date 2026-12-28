import React from 'react';
import { Text, View } from 'bootstrap-rn';

const SIDES = [
  'border',
  'border-top',
  'border-end',
  'border-bottom',
  'border-start',
];

export default function BordersSides() {
  return (
    <View styleName="flex-row flex-wrap gap-3">
      {SIDES.map((side) => (
        <View key={side} styleName={`${side} p-3`}>
          <Text>{side}</Text>
        </View>
      ))}
    </View>
  );
}
