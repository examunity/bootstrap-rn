import React from 'react';
import { Card, Nav, Text } from 'bootstrap-rn';

export default function CardNavigation() {
  return (
    <Card>
      <Card.Header>
        <Nav variant="tabs">
          <Nav.Link active>
            <Text>Active</Text>
          </Nav.Link>
          <Nav.Link>
            <Text>Link</Text>
          </Nav.Link>
        </Nav>
      </Card.Header>
      <Card.Body>
        <Card.Text>The tabs are connected with the body.</Card.Text>
      </Card.Body>
    </Card>
  );
}
