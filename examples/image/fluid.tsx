import React from 'react';
import { Image } from 'bootstrap-rn';

// A grey pixel.
const IMAGE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR42mNoAQAAhgCFEX23WwAAAABJRU5ErkJggg==';

export default function ImageFluid() {
  return (
    <Image
      fluid
      source={{ uri: IMAGE }}
      style={{ width: 600, aspectRatio: 4 }}
      accessibilityLabel="Placeholder"
    />
  );
}
