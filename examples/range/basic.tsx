import React, { useState } from 'react';
import { Range, Text } from 'bootstrap-rn';

export default function RangeBasic() {
  const [value, setValue] = useState(30);

  return (
    <>
      <Text>Value: {value}</Text>
      <Range
        value={value}
        onValueChange={setValue}
        step={5}
        aria-label="Value"
      />
      <Range disabled aria-label="Disabled" />
    </>
  );
}
