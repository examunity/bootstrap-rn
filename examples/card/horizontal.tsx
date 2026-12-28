import React from 'react';
import { Card, Image } from 'bootstrap-rn';

// A grey pixel.
const IMAGE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR42mNoAQAAhgCFEX23WwAAAABJRU5ErkJggg==';

export default function CardHorizontal() {
  return (
    <Card styleName="flex-row">
      <Image
        source={{ uri: IMAGE }}
        style={{ width: 120 }}
        styleName="rounded-start"
        accessibilityLabel="Placeholder"
      />
      <Card.Body styleName="flex-shrink-1">
        <Card.Title>Card title</Card.Title>
        <Card.Text>
          The image is next to the text instead of above it.
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
