import React from 'react';
import { Text, useViewport } from 'bootstrap-rn';

export default function BreakpointsHooks() {
  const viewport = useViewport();

  // The viewport is unknown until the component is mounted.
  if (viewport === null) {
    return null;
  }

  return <Text>Current breakpoint: {viewport}</Text>;
}
