import React from 'react';
import { ListGroup, Text } from 'bootstrap-rn';

export default function ListGroupBasic() {
  return (
    <ListGroup>
      <ListGroup.Item active>
        <Text>Active item</Text>
      </ListGroup.Item>
      <ListGroup.Item>
        <Text>Item</Text>
      </ListGroup.Item>
      <ListGroup.Item disabled>
        <Text>Disabled item</Text>
      </ListGroup.Item>
      <ListGroup.Item color="success">
        <Text>Success item</Text>
      </ListGroup.Item>
    </ListGroup>
  );
}
