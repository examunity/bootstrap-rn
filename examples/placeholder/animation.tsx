import React from 'react';
import { Placeholder, Placeholders } from 'bootstrap-rn';

export default function PlaceholderAnimation() {
  return (
    <>
      <Placeholders animation="glow" styleName="mb-3">
        <Placeholder styleName="w-75" />
      </Placeholders>
      <Placeholders animation="wave">
        <Placeholder styleName="w-75" />
      </Placeholders>
    </>
  );
}
