import React from 'react';
import { Button, Col, Container, Input, Row, Text } from 'bootstrap-rn';

export default function FormLayoutInline() {
  return (
    <Container fluid>
      <Row gutter={3} styleName="align-items-center">
        <Col>
          <Input placeholder="Email" />
        </Col>
        <Col>
          <Input placeholder="Password" secureTextEntry />
        </Col>
        <Col size="auto">
          <Button>
            <Text>Sign in</Text>
          </Button>
        </Col>
      </Row>
    </Container>
  );
}
