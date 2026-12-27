import React from 'react';
import { Nav, Text } from 'bootstrap-rn';

export default function NavFill() {
  return (
    <>
      <Nav variant="pills" fill styleName="mb-3">
        <Nav.Link active>
          <Text>Active</Text>
        </Nav.Link>
        <Nav.Link>
          <Text>Much longer nav link</Text>
        </Nav.Link>
      </Nav>
      <Nav variant="pills" justified>
        <Nav.Link active>
          <Text>Active</Text>
        </Nav.Link>
        <Nav.Link>
          <Text>Much longer nav link</Text>
        </Nav.Link>
      </Nav>
    </>
  );
}
