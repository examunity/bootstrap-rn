import React from 'react';
import { Col, Container, Row, Text, View } from 'bootstrap-rn';

export default function GuttersBoth() {
  return (
    <Container>
      <Row cols={2} gutter={2} gutterSm={5}>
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
