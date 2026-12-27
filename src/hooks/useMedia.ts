import ViewportContext from '../ViewportContext';
import { unmountedMedia } from '../style/media';
import useForcedContext from './useForcedContext';
import type { MediaHandler } from '../types';

// Returns a media handler with breakpoint ranges like Bootstrap's mixins (see
// createMediaHandler). It throws if used before mounting (on web and native),
// because the viewport is unknown during server-side rendering on web. Check
// with useViewport whether it can be used yet. Use css media queries (e.g.
// media-breakpoint-* mixins or the Breakpoint component) for the initial render
// instead.
export default function useMedia(): MediaHandler {
  const { media, mounted } = useForcedContext(ViewportContext);

  return mounted ? media : unmountedMedia;
}
