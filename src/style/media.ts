import StyleSheet from './StyleSheet';
import type { MediaHandler, Viewport } from '../types';

const UNCHECKED = Symbol('bootstrap-rn.media.unchecked');

type InternalMediaHandler = MediaHandler & { [UNCHECKED]?: MediaHandler };

const throwNotMounted = (): never => {
  throw new Error(
    'The media handler can not be used before mounting, because the viewport is unknown during server-side rendering. Check with useViewport whether the viewport is known yet, or use css media queries (e.g. media-breakpoint-* mixins or the Breakpoint component) for the initial render instead.',
  );
};

// Same semantics as Bootstrap 5's breakpoint mixins:
// - up(md): md and larger
// - down(md): smaller than md
// - only(md): md only
// - between(md, xl): md and larger, but smaller than xl
// Like in Bootstrap, a breakpoint without a minimum width (xs) has no upper
// limit, e.g. down(xs) is always true.
const createHandler = (getViewport: () => Viewport): MediaHandler => {
  const breakpoints = StyleSheet.value('grid-breakpoints') as Record<
    string,
    number
  >;
  const keys = Object.keys(breakpoints);

  const up = (point: Viewport) =>
    keys.indexOf(getViewport()) >= keys.indexOf(point);

  const down = (point: Viewport) =>
    keys.indexOf(getViewport()) < keys.indexOf(point) || !breakpoints[point];

  const only = (point: Viewport) => getViewport() === point;

  const between = (lower: Viewport, upper: Viewport) =>
    up(lower) && down(upper);

  return { up, down, only, between };
};

// The media handler throws until mounted on all platforms, so that it behaves
// the same on web (where the viewport is unknown before mounting) and native.
// Internally (e.g. for resolving styles on native) the viewport is used as soon
// as it is known, see getUncheckedMedia.
export function createMediaHandler(
  viewport: Viewport | null,
  mounted: boolean,
): MediaHandler {
  const unchecked = createHandler(() => viewport ?? throwNotMounted());
  const checked = mounted ? unchecked : createHandler(throwNotMounted);

  return { ...checked, [UNCHECKED]: unchecked } as InternalMediaHandler;
}

// Returns a media handler that works before mounting if the viewport is known
// (always on native, after mounting on web). For internal use only.
export function getUncheckedMedia(media: MediaHandler): MediaHandler {
  return (media as InternalMediaHandler)[UNCHECKED] ?? media;
}
