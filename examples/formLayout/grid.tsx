import React from 'react';
import { Col, Container, FormLabel, Input, Row, Text } from 'bootstrap-rn';

export default function FormLayoutGrid() {
  return (
    <Container fluid>
      <Row gutter={3}>
        <Col sizeSm={6}>
          <FormLabel>
            <Text>First name</Text>
          </FormLabel>
          <Input />
        </Col>
        <Col sizeSm={6}>
          <FormLabel>
            <Text>Last name</Text>
          </FormLabel>
          <Input />
        </Col>
        <Col size={12}>
          <FormLabel>
            <Text>Address</Text>
          </FormLabel>
          <Input />
        </Col>
        <Col sizeSm={8}>
          <FormLabel>
            <Text>City</Text>
          </FormLabel>
          <Input />
        </Col>
        <Col sizeSm={4}>
          <FormLabel>
            <Text>Zip</Text>
          </FormLabel>
          <Input />
        </Col>
      </Row>
    </Container>
  );
}
