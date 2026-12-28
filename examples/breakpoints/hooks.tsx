import React from 'react';
import { Text, useMedia, useViewport } from 'bootstrap-rn';

export default function BreakpointsHooks() {
  const viewport = useViewport();
  const media = useMedia();

  // The viewport is unknown until the component is mounted.
  if (viewport === null) {
    return null;
  }

  return (
    <Text>
      {viewport}: {media.up('sm') ? 'Wide window' : 'Narrow window'}
    </Text>
  );
}
