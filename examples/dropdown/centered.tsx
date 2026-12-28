import React from 'react';
import { Button, Dropdown, Text, View } from 'bootstrap-rn';

export default function DropdownCentered() {
  return (
    <View styleName="flex-row justify-content-center">
      <Dropdown center>
        <Button toggle={Dropdown}>
          <Text>Centered</Text>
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
