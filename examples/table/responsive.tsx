import React from 'react';
import { Table, Text } from 'bootstrap-rn';

const USERS = [
  ['1', 'Mark', 'Otto'],
  ['2', 'Jacob', 'Thornton'],
  ['3', 'Larry', 'Bird'],
];

export default function TableResponsive() {
  return (
    <Table responsive style={{ minWidth: 800 }}>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>
            <Text>#</Text>
          </Table.HeaderCell>
          <Table.HeaderCell>
            <Text>First</Text>
          </Table.HeaderCell>
          <Table.HeaderCell>
            <Text>Last</Text>
          </Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {USERS.map(([id, first, last]) => (
          <Table.Row key={id}>
            <Table.HeaderCell>
              <Text>{id}</Text>
            </Table.HeaderCell>
            <Table.Cell>
              <Text>{first}</Text>
            </Table.Cell>
            <Table.Cell>
              <Text>{last}</Text>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
