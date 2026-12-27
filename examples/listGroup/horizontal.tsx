import React from 'react';
import { ListGroup, Text } from 'bootstrap-rn';

export default function ListGroupHorizontal() {
  return (
    <ListGroup horizontal="sm">
      <ListGroup.Item>
        <Text>First</Text>
      </ListGroup.Item>
      <ListGroup.Item>
        <Text>Second</Text>
      </ListGroup.Item>
      <ListGroup.Item>
        <Text>Third</Text>
      </ListGroup.Item>
    </ListGroup>
  );
}
