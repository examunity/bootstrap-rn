import React from 'react';
import { Col, Container, Row, Text } from 'bootstrap-rn';

export default function GridAutoWidth() {
  return (
    <Container>
      <Row>
        <Col styleName="border">
          <Text>Remaining space</Text>
        </Col>
        <Col size="auto" styleName="border">
          <Text>Width of the content</Text>
        </Col>
        <Col size={3} styleName="border">
          <Text>3 columns</Text>
        </Col>
      </Row>
    </Container>
  );
}
