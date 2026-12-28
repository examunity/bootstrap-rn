import React from 'react';
import { View } from 'bootstrap-rn';

const POSITIONS = [
  'top-0 start-0',
  'top-0 end-0',
  'top-50 start-50',
  'bottom-50 end-50',
  'bottom-0 start-0',
  'bottom-0 end-0',
];

export default function PositionArrange() {
  return (
    <View
      styleName="position-relative bg-body-secondary m-3"
      style={{ height: 160 }}
    >
      {POSITIONS.map((position) => (
        <View
          key={position}
          styleName={`${position} position-absolute bg-primary p-2`}
        />
      ))}
    </View>
  );
}
