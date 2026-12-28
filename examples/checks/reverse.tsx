import React, { useState } from 'react';
import { Checkbox, FormCheck, Switch, Text } from 'bootstrap-rn';

export default function ChecksReverse() {
  const [checkbox, setCheckbox] = useState(false);
  const [enabled, setEnabled] = useState(false);

  return (
    <>
      <FormCheck reverse>
        <Checkbox value={checkbox} onValueChange={setCheckbox} />
        <FormCheck.Label>
          <Text>Checkbox</Text>
        </FormCheck.Label>
      </FormCheck>
      <FormCheck reverse>
        <Switch value={enabled} onValueChange={setEnabled} />
        <FormCheck.Label>
          <Text>Switch</Text>
        </FormCheck.Label>
      </FormCheck>
    </>
  );
}
