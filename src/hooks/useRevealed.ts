import { useState } from 'react';
import ViewportContext from '../ViewportContext';
import useForcedContext from './useForcedContext';
import type { Viewport } from '../types';

// Native: Returns whether the viewport has been in the range of breakpoints
// yet, so that children are mounted once they are visible for the first time.
// After that they stay mounted, so that they keep their state when the viewport
// changes (e.g. by rotating the device).
export default function useRevealed(lower: Viewport, upper: Viewport | '') {
  const { media } = useForcedContext(ViewportContext);

  const visible = media.up(lower) && (!upper || media.down(upper));
  const [revealed, setRevealed] = useState(visible);

  if (visible && !revealed) {
    setRevealed(true);
  }

  return visible || revealed;
}
