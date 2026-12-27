import React from 'react';
import { Button, Input, InputGroup, Text } from 'bootstrap-rn';

export default function InputGroupBasic() {
  return (
    <>
      <InputGroup styleName="mb-3">
        <InputGroup.Text>
          <Text>@</Text>
        </InputGroup.Text>
        <Input placeholder="Username" />
      </InputGroup>
      <InputGroup>
        <Input placeholder="Search" />
        <Button color="secondary" outline>
          <Text>Search</Text>
        </Button>
      </InputGroup>
    </>
  );
}
