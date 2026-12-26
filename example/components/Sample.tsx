import React from 'react';
import { Card } from 'bootstrap-rn';

type SampleProps = {
  title: string;
  children: React.ReactNode;
};

function Sample({ title, children }: SampleProps) {
  return (
    <Card styleName="mb-3">
      <Card.Header>
        <Card.Title styleName="mb-0">{title}</Card.Title>
      </Card.Header>
      <Card.Body>{children}</Card.Body>
    </Card>
  );
}

export default Sample;
