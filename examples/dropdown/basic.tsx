import React from 'react';
import { Button, Dropdown, Text, View } from 'bootstrap-rn';

export default function DropdownBasic() {
  return (
    <View styleName="flex-row">
      <Dropdown>
        <Button toggle={Dropdown}>
          <Text>Show menu</Text>
        </Button>
        <Dropdown.Menu>
          <Dropdown.Header>
            <Text>Header</Text>
          </Dropdown.Header>
          <Dropdown.Item active>
            <Text>Active item</Text>
          </Dropdown.Item>
          <Dropdown.Item>
            <Text>Item</Text>
          </Dropdown.Item>
          <Dropdown.Item disabled>
            <Text>Disabled item</Text>
          </Dropdown.Item>
          <Dropdown.Divider />
          <Dropdown.ItemText>Plain text</Dropdown.ItemText>
        </Dropdown.Menu>
      </Dropdown>
    </View>
  );
}
