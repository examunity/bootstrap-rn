import React from 'react';
import { Pagination, Text } from 'bootstrap-rn';

export default function PaginationBasic() {
  return (
    <Pagination>
      <Pagination.Item disabled>
        <Text>Previous</Text>
      </Pagination.Item>
      <Pagination.Item active>
        <Text>1</Text>
      </Pagination.Item>
      <Pagination.Item>
        <Text>2</Text>
      </Pagination.Item>
      <Pagination.Item>
        <Text>3</Text>
      </Pagination.Item>
      <Pagination.Item>
        <Text>Next</Text>
      </Pagination.Item>
    </Pagination>
  );
}
