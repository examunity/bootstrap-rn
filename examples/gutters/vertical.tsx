import React from 'react';
import { Col, Container, Row, Text, View } from 'bootstrap-rn';

export default function GuttersVertical() {
  return (
    <Container>
      <Row cols={2} gutterY={5}>
        {[1, 2, 3, 4].map((item) => (
          <Col key={item}>
            <View styleName="border bg-body-secondary p-2">
              <Text>Item {item}</Text>
            </View>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
