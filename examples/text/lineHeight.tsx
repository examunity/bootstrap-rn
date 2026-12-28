import React from 'react';
import { Text } from 'bootstrap-rn';

const HEIGHTS = ['1', 'sm', 'base', 'lg'];

export default function TextLineHeight() {
  return (
    <>
      {HEIGHTS.map((height) => (
        <Text
          key={height}
          styleName={`lh-${height} mb-3`}
          style={{ maxWidth: 240 }}
        >
          lh-{height}: This text is long enough to need more than one line.
        </Text>
      ))}
    </>
  );
}
