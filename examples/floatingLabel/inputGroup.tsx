import React from 'react';
import { FloatingLabel, Input, InputGroup, Text } from 'bootstrap-rn';

export default function FloatingLabelInputGroup() {
  return (
    <InputGroup>
      <InputGroup.Text>
        <Text>@</Text>
      </InputGroup.Text>
      <FloatingLabel label="Username">
        <Input />
      </FloatingLabel>
    </InputGroup>
  );
}
