import React from 'react';
import { Placeholder, Placeholders } from 'bootstrap-rn';

export default function PlaceholderBasic() {
  return (
    <Placeholders>
      <Placeholder size="lg" styleName="w-50" />
      <Placeholder styleName="w-75" />
      <Placeholder size="sm" styleName="w-100" />
      <Placeholder size="xs" styleName="w-25 bg-primary" />
    </Placeholders>
  );
}
