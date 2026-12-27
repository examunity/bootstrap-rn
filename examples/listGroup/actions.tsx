import React from 'react';
import { ListGroup, Text } from 'bootstrap-rn';

export default function ListGroupActions() {
  return (
    <ListGroup flush>
      <ListGroup.ItemAction>
        <Text>First action</Text>
      </ListGroup.ItemAction>
      <ListGroup.ItemAction color="danger">
        <Text>Danger action</Text>
      </ListGroup.ItemAction>
      <ListGroup.ItemAction disabled>
        <Text>Disabled action</Text>
      </ListGroup.ItemAction>
    </ListGroup>
  );
}
