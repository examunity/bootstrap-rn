import React from 'react';
import { Card, Text } from 'bootstrap-rn';

export default function CardBasic() {
  return (
    <Card>
      <Card.Header>
        <Text>Header</Text>
      </Card.Header>
      <Card.Body>
        <Card.Text>This is some text in the body.</Card.Text>
      </Card.Body>
      <Card.Footer>
        <Text>Footer</Text>
      </Card.Footer>
    </Card>
  );
}
