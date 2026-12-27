import React from 'react';
import { Nav, Text } from 'bootstrap-rn';

export default function NavUnderline() {
  return (
    <Nav variant="underline">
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
  );
}
