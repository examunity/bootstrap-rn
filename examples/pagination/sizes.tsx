import React from 'react';
import { Pagination, Text } from 'bootstrap-rn';

export default function PaginationSizes() {
  return (
    <>
      <Pagination size="sm">
        <Pagination.Item active>
          <Text>1</Text>
        </Pagination.Item>
        <Pagination.Item>
          <Text>2</Text>
        </Pagination.Item>
        <Pagination.Item>
          <Text>3</Text>
        </Pagination.Item>
      </Pagination>
      <Pagination size="lg">
        <Pagination.Item active>
          <Text>1</Text>
        </Pagination.Item>
        <Pagination.Item>
          <Text>2</Text>
        </Pagination.Item>
        <Pagination.Item>
          <Text>3</Text>
        </Pagination.Item>
      </Pagination>
    </>
  );
}
