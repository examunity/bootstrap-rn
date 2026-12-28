import React from 'react';
import { Button, Dropdown, Text, View } from 'bootstrap-rn';

export default function DropdownAlignment() {
  return (
    <View styleName="flex-row justify-content-center gap-2">
      <Dropdown>
        <Button toggle={Dropdown}>
          <Text>End</Text>
        </Button>
        <Dropdown.Menu end>
          <Dropdown.Item>
            <Text>First item</Text>
          </Dropdown.Item>
          <Dropdown.Item>
            <Text>Second item</Text>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      <Dropdown>
        <Button toggle={Dropdown}>
          <Text>End from sm</Text>
        </Button>
        <Dropdown.Menu end="sm">
          <Dropdown.Item>
            <Text>First item</Text>
          </Dropdown.Item>
          <Dropdown.Item>
            <Text>Second item</Text>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </View>
  );
}
