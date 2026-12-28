import React from 'react';
import { Col, Container, Row, Text } from 'bootstrap-rn';

const ALIGNMENTS = ['start', 'center', 'end', 'between', 'around'] as const;

export default function ColumnsHorizontal() {
  return (
    <Container>
      {ALIGNMENTS.map((alignment) => (
        <Row key={alignment} styleName={`justify-content-${alignment} mb-3`}>
          <Col size={4} styleName="border">
            <Text>{alignment}</Text>
          </Col>
          <Col size={4} styleName="border">
            <Text>{alignment}</Text>
          </Col>
        </Row>
      ))}
    </Container>
  );
}
