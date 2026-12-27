import React from 'react';
import { Table, Text } from 'bootstrap-rn';

const COLORS = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'light',
  'dark',
] as const;

export default function TableColors() {
  return (
    <Table>
      <Table.Body>
        {COLORS.map((color) => (
          <Table.Row key={color} color={color}>
            <Table.HeaderCell>
              <Text>{color}</Text>
            </Table.HeaderCell>
            <Table.Cell>
              <Text>Cell</Text>
            </Table.Cell>
            <Table.Cell active>
              <Text>Active cell</Text>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
