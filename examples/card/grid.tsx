import React from 'react';
import { Card, Col, Container, Row } from 'bootstrap-rn';

export default function CardGrid() {
  return (
    <Container fluid>
      <Row cols={1} colsSm={2} gutter={3}>
        {[1, 2, 3, 4].map((item) => (
          <Col key={item}>
            <Card>
              <Card.Body>
                <Card.Title>Card {item}</Card.Title>
                <Card.Text>Some text of the card.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
