import React, { useState } from 'react';
import { FormCheck, Radio, Text } from 'bootstrap-rn';

const SIZES = ['Small', 'Medium', 'Large'];

export default function ChecksRadio() {
  const [size, setSize] = useState('Small');

  return (
    <Radio.Group selectedValue={size} onValueChange={setSize}>
      {SIZES.map((value) => (
        <FormCheck key={value}>
          <Radio value={value} />
          <FormCheck.Label>
            <Text>{value}</Text>
          </FormCheck.Label>
        </FormCheck>
      ))}
    </Radio.Group>
  );
}
