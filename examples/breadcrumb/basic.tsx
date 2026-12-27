import React from 'react';
import { Breadcrumb, Link, Text } from 'bootstrap-rn';

export default function BreadcrumbBasic() {
  return (
    <Breadcrumb>
      <Breadcrumb.Item>
        <Link>Home</Link>
      </Breadcrumb.Item>
      <Breadcrumb.Item>
        <Link>Library</Link>
      </Breadcrumb.Item>
      <Breadcrumb.Item active>
        <Text>Data</Text>
      </Breadcrumb.Item>
    </Breadcrumb>
  );
}
