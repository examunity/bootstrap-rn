import React from 'react';
import { View } from 'bootstrap-rn';

const POSITIONS = [
  'top-0 start-0',
  'top-0 start-50',
  'top-0 start-100',
  'top-50 start-0',
  'top-50 start-50',
  'top-50 start-100',
  'top-100 start-0',
  'top-100 start-50',
  'top-100 start-100',
];

export default function PositionCenter() {
  return (
    <View
      styleName="position-relative bg-body-secondary m-3"
      style={{ height: 160 }}
    >
      {POSITIONS.map((position) => (
        <View
          key={position}
          styleName={`${position} position-absolute translate-middle bg-primary p-2`}
        />
      ))}
    </View>
  );
}
