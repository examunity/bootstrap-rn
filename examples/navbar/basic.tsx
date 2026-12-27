import React from 'react';
import { Container, Dropdown, Nav, Navbar, Text } from 'bootstrap-rn';

export default function NavbarBasic() {
  return (
    <Navbar expand="sm" styleName="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand>
          <Text>Navbar</Text>
        </Navbar.Brand>
        <Navbar.Toggler />
        <Navbar.Collapse>
          <Nav>
            <Nav.Link active>
              <Text>Home</Text>
            </Nav.Link>
            <Nav.Link>
              <Text>Features</Text>
            </Nav.Link>
            <Dropdown>
              <Nav.Link toggle={Dropdown}>
                <Text>More</Text>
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
            <Nav.Link disabled>
              <Text>Disabled</Text>
            </Nav.Link>
          </Nav>
          <Navbar.Text>Some text</Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
