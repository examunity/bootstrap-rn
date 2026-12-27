import React from 'react';
import { List, Text } from 'bootstrap-rn';

export default function TypographyLists() {
  return (
    <>
      <List>
        <List.Item>
          <Text>First</Text>
        </List.Item>
        <List.Item>
          <Text>Second</Text>
        </List.Item>
      </List>
      <List ordered>
        <List.Item>
          <Text>First</Text>
        </List.Item>
        <List.Item>
          <Text>Second</Text>
        </List.Item>
      </List>
      <List variant="unstyled">
        <List.Item>
          <Text>First</Text>
        </List.Item>
        <List.Item>
          <Text>Second</Text>
        </List.Item>
      </List>
      <List variant="inline">
        <List.Item>
          <Text>First</Text>
        </List.Item>
        <List.Item>
          <Text>Second</Text>
        </List.Item>
      </List>
    </>
  );
}
