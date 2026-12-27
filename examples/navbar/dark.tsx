import React from 'react';
import { Container, Nav, Navbar, Text } from 'bootstrap-rn';

export default function NavbarDark() {
  return (
    <Navbar variant="dark" styleName="bg-primary">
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
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
