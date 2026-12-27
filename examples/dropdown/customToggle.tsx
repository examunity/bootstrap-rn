import React from 'react';
import { Button, Dropdown, Text, View } from 'bootstrap-rn';

export default function DropdownCustomToggle() {
  return (
    <View styleName="flex-row">
      <Dropdown>
        <Dropdown.Toggle>
          {(toggleProps) => (
            <Button {...toggleProps} color="secondary">
              <Text>Custom toggle</Text>
            </Button>
          )}
        </Dropdown.Toggle>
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
