import React from 'react';
import { Heading, Table, Text } from 'bootstrap-rn';
import type { TableProps } from 'bootstrap-rn';
import Sample from './Sample';

const ROWS = [
  ['1', 'Mark', 'Otto'],
  ['2', 'Jacob', 'Thornton'],
  ['3', 'Larry', 'Bird'],
];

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

function SampleRows(props: Omit<TableProps, 'children'>) {
  return (
    <Table {...props}>
      <Table.Head>
        <Table.Row>
          {['#', 'First', 'Last'].map((title) => (
            <Table.HeaderCell key={title}>
              <Text>{title}</Text>
            </Table.HeaderCell>
          ))}
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {ROWS.map(([id, first, last]) => (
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

function SampleTable() {
  return (
    <>
      <Heading size={2}>Table</Heading>
      <Sample title="Default">
        <SampleRows caption="List of users" />
      </Sample>
      <Sample title="Striped rows with hover">
        <SampleRows striped hover />
      </Sample>
      <Sample title="Striped columns, small">
        <SampleRows stripedColumns size="sm" />
      </Sample>
      <Sample title="Bordered">
        <SampleRows bordered />
      </Sample>
      <Sample title="Borderless">
        <SampleRows borderless />
      </Sample>
      <Sample title="Responsive">
        <SampleRows responsive style={{ minWidth: 800 }} />
      </Sample>
      <Sample title="Colors">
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
      </Sample>
    </>
  );
}

export default SampleTable;
