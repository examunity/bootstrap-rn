import React from 'react';
import { ListGroup, Text } from 'bootstrap-rn';

export default function ListGroupNumbered() {
  return (
    <ListGroup numbered>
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
