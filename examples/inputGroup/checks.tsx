import React, { useState } from 'react';
import { Checkbox, Input, InputGroup } from 'bootstrap-rn';

export default function InputGroupChecks() {
  const [checked, setChecked] = useState(false);

  return (
    <InputGroup>
      <InputGroup.Text>
        <Checkbox
          value={checked}
          onValueChange={setChecked}
          aria-label="Use this value"
        />
      </InputGroup.Text>
      <Input placeholder="Value" disabled={!checked} />
    </InputGroup>
  );
}
