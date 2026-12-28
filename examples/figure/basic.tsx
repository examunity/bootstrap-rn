import React from 'react';
import { Figure } from 'bootstrap-rn';

// A grey pixel.
const IMAGE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR42mNoAQAAhgCFEX23WwAAAABJRU5ErkJggg==';

export default function FigureBasic() {
  return (
    <Figure>
      <Figure.Image
        source={{ uri: IMAGE }}
        style={{ width: 200, height: 120 }}
        accessibilityLabel="Placeholder"
      />
      <Figure.Caption>A caption for the image.</Figure.Caption>
    </Figure>
  );
}
