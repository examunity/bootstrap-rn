import React from 'react';
import { Nav, Text, View } from 'bootstrap-rn';

export default function NavVertical() {
  return (
    <View styleName="flex-row">
      <Nav variant="pills" styleName="flex-column">
        <Nav.Link active>
          <Text>Active</Text>
        </Nav.Link>
        <Nav.Link>
          <Text>Link</Text>
        </Nav.Link>
        <Nav.Link disabled>
          <Text>Disabled</Text>
        </Nav.Link>
      </Nav>
    </View>
  );
}
