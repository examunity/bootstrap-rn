import ViewportContext from '../ViewportContext';
import useForcedContext from './useForcedContext';
import type { Viewport } from '../types';

// Returns the current viewport (e.g. "md") or null before mounting (on web and
// native, like useMedia), because the viewport is unknown during server-side
// rendering on web. Use it to check whether the media handler (see useMedia)
// can be used, e.g. viewport !== null && media.up('lg'), or to defer logic
// until mounting. Use css media queries (e.g. media-breakpoint-* mixins or the
// Breakpoint component) for content that depends on the viewport in the
// initial render instead.
export default function useViewport(): Viewport | null {
  const { viewport, mounted } = useForcedContext(ViewportContext);

  return mounted ? viewport : null;
}
