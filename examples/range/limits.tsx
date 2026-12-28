import React, { useState } from 'react';
import { Range, Text } from 'bootstrap-rn';

export default function RangeLimits() {
  const [value, setValue] = useState(2.5);

  return (
    <>
      <Text>Value: {value}</Text>
      <Range
        value={value}
        onValueChange={setValue}
        min={0}
        max={5}
        step={0.5}
        aria-label="Value"
      />
    </>
  );
}
