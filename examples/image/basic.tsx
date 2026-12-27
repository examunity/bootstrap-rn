import React from 'react';
import { Image, View } from 'bootstrap-rn';

// A grey pixel.
const IMAGE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR42mNoAQAAhgCFEX23WwAAAABJRU5ErkJggg==';

export default function ImageBasic() {
  return (
    <View styleName="flex-row gap-3">
      <Image
        source={{ uri: IMAGE }}
        style={{ width: 120, height: 120 }}
        accessibilityLabel="Placeholder"
      />
      <Image
        source={{ uri: IMAGE }}
        style={{ width: 120, height: 120 }}
        styleName="rounded-circle"
        accessibilityLabel="Round placeholder"
      />
      <Image
        thumbnail
        source={{ uri: IMAGE }}
        style={{ width: 120, height: 120 }}
        accessibilityLabel="Thumbnail"
      />
    </View>
  );
}
