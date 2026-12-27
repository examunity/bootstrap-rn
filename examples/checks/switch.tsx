import React, { useState } from 'react';
import { FormCheck, Switch, Text } from 'bootstrap-rn';

export default function ChecksSwitch() {
  const [value, setValue] = useState(false);

  return (
    <>
      <FormCheck>
        <Switch value={value} onValueChange={setValue} />
        <FormCheck.Label>
          <Text>Switch</Text>
        </FormCheck.Label>
      </FormCheck>
      <FormCheck disabled>
        <Switch value={value} onValueChange={setValue} />
        <FormCheck.Label>
          <Text>Disabled</Text>
        </FormCheck.Label>
      </FormCheck>
    </>
  );
}
