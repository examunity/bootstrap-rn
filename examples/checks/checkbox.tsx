import React, { useState } from 'react';
import { Checkbox, FormCheck, Text } from 'bootstrap-rn';

export default function ChecksCheckbox() {
  const [value, setValue] = useState(false);

  return (
    <>
      <FormCheck>
        <Checkbox value={value} onValueChange={setValue} />
        <FormCheck.Label>
          <Text>Checkbox</Text>
        </FormCheck.Label>
      </FormCheck>
      <FormCheck disabled>
        <Checkbox value={value} onValueChange={setValue} />
        <FormCheck.Label>
          <Text>Disabled</Text>
        </FormCheck.Label>
      </FormCheck>
    </>
  );
}
