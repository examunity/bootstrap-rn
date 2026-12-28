import React from 'react';
import { Button, Dropdown, Text, View } from 'bootstrap-rn';

const DIRECTIONS = ['up', 'end', 'down', 'start'] as const;

export default function DropdownDirection() {
  return (
    <View
      styleName="flex-row flex-wrap justify-content-center gap-2"
      style={{ paddingVertical: 90 }}
    >
      {DIRECTIONS.map((direction) => (
        <Dropdown key={direction} direction={direction}>
          <Button toggle={Dropdown} color="secondary">
            <Text>{direction}</Text>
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
      ))}
    </View>
  );
}
