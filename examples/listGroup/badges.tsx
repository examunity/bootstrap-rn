import React from 'react';
import { Badge, ListGroup, Text } from 'bootstrap-rn';

const FOLDERS = [
  { name: 'Inbox', count: 14 },
  { name: 'Drafts', count: 2 },
  { name: 'Spam', count: 1 },
];

export default function ListGroupBadges() {
  return (
    <ListGroup>
      {FOLDERS.map(({ name, count }) => (
        <ListGroup.Item
          key={name}
          styleName="flex-row justify-content-between align-items-center"
        >
          <Text>{name}</Text>
          <Badge styleName="bg-primary rounded-pill">
            <Text>{count}</Text>
          </Badge>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}
