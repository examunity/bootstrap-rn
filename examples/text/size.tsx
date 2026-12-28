import React from 'react';
import { Text } from 'bootstrap-rn';

export default function TextSize() {
  return [1, 2, 3, 4, 5, 6].map((size) => (
    <Text key={size} styleName={`fs-${size} mb-3`}>
      fs-{size}
    </Text>
  ));
}
