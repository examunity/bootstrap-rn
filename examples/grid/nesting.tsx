import React from 'react';
import { Col, Container, Row, Text } from 'bootstrap-rn';

export default function GridNesting() {
  return (
    <Container>
      <Row>
        <Col size={4} styleName="border">
          <Text>Level 1</Text>
        </Col>
        <Col size={8} styleName="border">
          <Row>
            <Col size={6} styleName="border">
              <Text>Level 2</Text>
            </Col>
            <Col size={6} styleName="border">
              <Text>Level 2</Text>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
}
