import React from 'react';
import { Nav, Text } from 'bootstrap-rn';

export default function NavAlignment() {
  return (
    <>
      <Nav styleName="justify-content-center">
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
      <Nav styleName="justify-content-end">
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
    </>
  );
}
