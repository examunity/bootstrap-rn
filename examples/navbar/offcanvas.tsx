import React from 'react';
import {
  CloseButton,
  Container,
  Nav,
  Navbar,
  Offcanvas,
  Text,
} from 'bootstrap-rn';

export default function NavbarOffcanvas() {
  return (
    <Navbar styleName="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand>
          <Text>Navbar</Text>
        </Navbar.Brand>
        <Navbar.Toggler />
        <Offcanvas placement="end">
          <Offcanvas.Header>
            <Offcanvas.Title>Menu</Offcanvas.Title>
            <CloseButton dismiss={Navbar} />
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav>
              <Nav.Link active>
                <Text>Home</Text>
              </Nav.Link>
              <Nav.Link>
                <Text>Features</Text>
              </Nav.Link>
            </Nav>
          </Offcanvas.Body>
        </Offcanvas>
      </Container>
    </Navbar>
  );
}
