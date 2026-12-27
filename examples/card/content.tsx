import React from 'react';
import { Card, Link } from 'bootstrap-rn';

// A grey pixel.
const IMAGE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR42mNoAQAAhgCFEX23WwAAAABJRU5ErkJggg==';

export default function CardContent() {
  return (
    <Card>
      <Card.Image
        placement="top"
        source={{ uri: IMAGE }}
        style={{ height: 120 }}
        accessibilityLabel="Placeholder"
      />
      <Card.Body>
        <Card.Title>Card title</Card.Title>
        <Card.Subtitle styleName="mb-2">Card subtitle</Card.Subtitle>
        <Card.Text>Some text of the card.</Card.Text>
        <Link>Card link</Link>
      </Card.Body>
    </Card>
  );
}
