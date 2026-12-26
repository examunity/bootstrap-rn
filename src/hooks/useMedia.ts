import { useMemo } from 'react';
import Context from '../Context';
import { createMediaHandler } from '../style/media';
import useForcedContext from './useForcedContext';
import type { MediaHandler } from '../types';

// Returns a media handler with breakpoint ranges like Bootstrap's mixins (see
// createMediaHandler). It throws if used before mounting (on web and native),
// because the viewport is unknown during server-side rendering on web. Check
// with useViewport whether it can be used yet. Use css media queries (e.g.
// media-breakpoint-* mixins or the Breakpoint component) for the initial render
// instead.
export default function useMedia(): MediaHandler {
  const { getViewport, isMounted } = useForcedContext(Context);

  const viewport = getViewport();
  const mounted = isMounted();

  return useMemo(
    () => createMediaHandler(viewport, mounted),
    [viewport, mounted],
  );
}
