import React from 'react';
import { Col, Container, FormLabel, Input, Row, Text } from 'bootstrap-rn';

export default function FormLayoutHorizontal() {
  return (
    <Container fluid>
      <Row styleName="mb-3">
        <Col size={3}>
          <FormLabel column>
            <Text>Email</Text>
          </FormLabel>
        </Col>
        <Col size={9}>
          <Input plaintext value="email@example.com" />
        </Col>
      </Row>
      <Row>
        <Col size={3}>
          <FormLabel column>
            <Text>Password</Text>
          </FormLabel>
        </Col>
        <Col size={9}>
          <Input secureTextEntry />
        </Col>
      </Row>
    </Container>
  );
}
