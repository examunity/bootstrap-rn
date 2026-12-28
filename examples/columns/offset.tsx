import React from 'react';
import { Col, Container, Row, Text } from 'bootstrap-rn';

export default function ColumnsOffset() {
  return (
    <Container>
      <Row styleName="mb-3">
        <Col size={4} styleName="border">
          <Text>4 columns</Text>
        </Col>
        <Col size={4} offset={4} styleName="border">
          <Text>4 columns, offset 4</Text>
        </Col>
      </Row>
      <Row>
        <Col size={6} offsetSm={3} styleName="border">
          <Text>6 columns, offset 3 from sm</Text>
        </Col>
      </Row>
    </Container>
  );
}
