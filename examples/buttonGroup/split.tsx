import React from 'react';
import { Button, ButtonGroup, Dropdown, Text, View } from 'bootstrap-rn';

export default function ButtonGroupSplit() {
  return (
    <View styleName="flex-row">
      <Dropdown>
        <ButtonGroup>
          <Button color="danger">
            <Text>Action</Text>
          </Button>
          <Button
            color="danger"
            split
            toggle={Dropdown}
            aria-label="Toggle menu"
          />
        </ButtonGroup>
        <Dropdown.Menu>
          <Dropdown.Item>
            <Text>First</Text>
          </Dropdown.Item>
          <Dropdown.Item>
            <Text>Second</Text>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </View>
  );
}
