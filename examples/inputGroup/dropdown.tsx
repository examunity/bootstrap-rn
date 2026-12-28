import React from 'react';
import { Button, Dropdown, Input, InputGroup, Text } from 'bootstrap-rn';

export default function InputGroupDropdown() {
  return (
    <InputGroup>
      <Dropdown>
        <Button toggle={Dropdown} color="secondary" outline>
          <Text>Menu</Text>
        </Button>
        <Dropdown.Menu>
          <Dropdown.Item>
            <Text>First item</Text>
          </Dropdown.Item>
          <Dropdown.Item>
            <Text>Second item</Text>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      <Input placeholder="Value" />
    </InputGroup>
  );
}
