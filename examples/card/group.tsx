import React from 'react';
import { Card } from 'bootstrap-rn';

export default function CardGroup() {
  return (
    <Card.Group>
      <Card>
        <Card.Body>
          <Card.Title>First</Card.Title>
          <Card.Text>
            All cards of the group are as tall as this one, which has the
            longest text.
          </Card.Text>
        </Card.Body>
      </Card>
      <Card>
        <Card.Body>
          <Card.Title>Second</Card.Title>
          <Card.Text>A short text.</Card.Text>
        </Card.Body>
      </Card>
      <Card>
        <Card.Body>
          <Card.Title>Third</Card.Title>
          <Card.Text>A short text.</Card.Text>
        </Card.Body>
      </Card>
    </Card.Group>
  );
}
