import React from 'react';
import { Nav, Text } from 'bootstrap-rn';

export default function NavPills() {
  return (
    <Nav variant="pills">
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
