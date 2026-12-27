import React from 'react';
import { Col, Container, Row, Text } from 'bootstrap-rn';

export default function GridResponsive() {
  return (
    <Container>
      <Row>
        <Col size={12} sizeSm={8} styleName="border">
          <Text>12 columns, 8 from sm</Text>
        </Col>
        <Col size={6} sizeSm={4} styleName="border">
          <Text>6 columns, 4 from sm</Text>
        </Col>
      </Row>
    </Container>
  );
}
