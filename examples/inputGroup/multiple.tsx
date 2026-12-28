import React from 'react';
import { Input, InputGroup, Text } from 'bootstrap-rn';

export default function InputGroupMultiple() {
  return (
    <>
      <InputGroup styleName="mb-3">
        <InputGroup.Text>
          <Text>Name</Text>
        </InputGroup.Text>
        <Input placeholder="First name" />
        <Input placeholder="Last name" />
      </InputGroup>
      <InputGroup>
        <InputGroup.Text>
          <Text>$</Text>
        </InputGroup.Text>
        <InputGroup.Text>
          <Text>0.00</Text>
        </InputGroup.Text>
        <Input placeholder="Amount" />
      </InputGroup>
    </>
  );
}
