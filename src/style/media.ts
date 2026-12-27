import StyleSheet from './StyleSheet';
import type { MediaHandler, Viewport } from '../types';

const throwNotMounted = (): never => {
  throw new Error(
    'The media handler can not be used before mounting, because the viewport is unknown during server-side rendering. Check with useViewport whether the viewport is known yet, or use css media queries (e.g. media-breakpoint-* mixins or the Breakpoint component) for the initial render instead.',
  );
};

// Used as long as the viewport must not be used.
export const unmountedMedia: MediaHandler = {
  up: throwNotMounted,
  down: throwNotMounted,
  only: throwNotMounted,
  between: throwNotMounted,
};

// Same semantics as Bootstrap 5's breakpoint mixins:
// - up(md): md and larger
// - down(md): smaller than md
// - only(md): md only
// - between(md, xl): md and larger, but smaller than xl
// Like in Bootstrap, a breakpoint without a minimum width (xs) has no upper
// limit, e.g. down(xs) is always true.
//
// The handler throws if the viewport is unknown (on web before mounting).
export function createMediaHandler(viewport: Viewport | null): MediaHandler {
  if (viewport === null) {
    return unmountedMedia;
  }

  const breakpoints = StyleSheet.value('grid-breakpoints') as Record<
    string,
    number
  >;
  const keys = Object.keys(breakpoints);
  const index = keys.indexOf(viewport);

  const up = (point: Viewport) => index >= keys.indexOf(point);

  const down = (point: Viewport) =>
    index < keys.indexOf(point) || !breakpoints[point];

  const only = (point: Viewport) => viewport === point;

  const between = (lower: Viewport, upper: Viewport) =>
    up(lower) && down(upper);

  return { up, down, only, between };
}
