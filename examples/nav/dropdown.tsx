import React from 'react';
import { Dropdown, Nav, Text } from 'bootstrap-rn';

export default function NavDropdown() {
  return (
    <Nav variant="tabs">
      <Nav.Link active>
        <Text>Active</Text>
      </Nav.Link>
      <Dropdown>
        <Nav.Link toggle={Dropdown}>
          <Text>Dropdown</Text>
        </Nav.Link>
        <Dropdown.Menu>
          <Dropdown.Item>
            <Text>First item</Text>
          </Dropdown.Item>
          <Dropdown.Item>
            <Text>Second item</Text>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      <Nav.Link>
        <Text>Link</Text>
      </Nav.Link>
    </Nav>
  );
}
