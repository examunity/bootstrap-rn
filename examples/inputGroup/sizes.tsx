import React from 'react';
import { Input, InputGroup, Text } from 'bootstrap-rn';

export default function InputGroupSizes() {
  return (
    <>
      <InputGroup size="sm" styleName="mb-3">
        <InputGroup.Text>
          <Text>@</Text>
        </InputGroup.Text>
        <Input placeholder="Small" />
      </InputGroup>
      <InputGroup styleName="mb-3">
        <InputGroup.Text>
          <Text>@</Text>
        </InputGroup.Text>
        <Input placeholder="Default" />
      </InputGroup>
      <InputGroup size="lg">
        <InputGroup.Text>
          <Text>@</Text>
        </InputGroup.Text>
        <Input placeholder="Large" />
      </InputGroup>
    </>
  );
}
