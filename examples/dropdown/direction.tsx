import React from 'react';
import { Button, Dropdown, Text, View } from 'bootstrap-rn';

export default function DropdownDirection() {
  return (
    <View styleName="flex-row">
      <Dropdown direction="end">
        <Button toggle={Dropdown}>
          <Text>Menu at the end</Text>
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
    </View>
  );
}
