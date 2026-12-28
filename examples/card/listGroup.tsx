import React from 'react';
import { Card, ListGroup, Text } from 'bootstrap-rn';

export default function CardListGroup() {
  return (
    <Card>
      <Card.Header>
        <Text>Header</Text>
      </Card.Header>
      <ListGroup flush>
        <ListGroup.Item>
          <Text>First item</Text>
        </ListGroup.Item>
        <ListGroup.Item>
          <Text>Second item</Text>
        </ListGroup.Item>
        <ListGroup.Item>
          <Text>Third item</Text>
        </ListGroup.Item>
      </ListGroup>
    </Card>
  );
}
