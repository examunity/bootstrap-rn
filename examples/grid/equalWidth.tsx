import React from 'react';
import { Col, Container, Row, Text } from 'bootstrap-rn';

export default function GridEqualWidth() {
  return (
    <Container>
      <Row>
        <Col styleName="border">
          <Text>1 of 3</Text>
        </Col>
        <Col styleName="border">
          <Text>2 of 3</Text>
        </Col>
        <Col styleName="border">
          <Text>3 of 3</Text>
        </Col>
      </Row>
    </Container>
  );
}
