import React from 'react';
import { Card } from 'bootstrap-rn';

// A grey pixel.
const IMAGE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR42mNoAQAAhgCFEX23WwAAAABJRU5ErkJggg==';

export default function CardImageOverlay() {
  return (
    <Card>
      <Card.Image
        source={{ uri: IMAGE }}
        style={{ height: 160 }}
        accessibilityLabel="Placeholder"
      />
      <Card.ImageOverlay>
        <Card.Title styleName="text-white">Card title</Card.Title>
        <Card.Text styleName="text-white">
          This text is above the image.
        </Card.Text>
      </Card.ImageOverlay>
    </Card>
  );
}
