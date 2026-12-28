import React from 'react';
import { Col, Container, Row, Text } from 'bootstrap-rn';

const ALIGNMENTS = ['start', 'center', 'end'] as const;

export default function ColumnsVertical() {
  return (
    <Container>
      {ALIGNMENTS.map((alignment) => (
        <Row key={alignment} styleName={`align-items-${alignment} mb-3`}>
          <Col styleName="border">
            <Text>{alignment}</Text>
          </Col>
          <Col styleName="border" style={{ height: 80 }}>
            <Text>Tall column</Text>
          </Col>
        </Row>
      ))}
    </Container>
  );
}
