import React from 'react';
import { Col, Container, Row, Text, View } from 'bootstrap-rn';

export default function GridRowColumns() {
  return (
    <Container>
      <Row cols={2} colsSm={3} gutter={3}>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Col key={item}>
            <View styleName="border p-2">
              <Text>Item {item}</Text>
            </View>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
