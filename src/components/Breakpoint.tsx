import React from 'react';
import View, { ViewRef } from './View';
import StyleSheet from '../style/StyleSheet';
import css from '../style/css';
import useRevealed from '../hooks/useRevealed';
import { GRID_BREAKPOINTS } from '../theme/proxies';
import type { Viewport } from '../types';

type Style = ReturnType<typeof css>;

// The upper breakpoint of down and between is excluded (like in Bootstrap 5),
// so xs as upper breakpoint would never match.
type UpperViewport = Exclude<Viewport, 'xs'>;

export type BreakpointRange =
  | { up: Viewport; down?: never; only?: never; between?: never }
  | { down: UpperViewport; up?: never; only?: never; between?: never }
  | { only: Viewport; up?: never; down?: never; between?: never }
  | {
      between: [Viewport, UpperViewport];
      up?: never;
      down?: never;
      only?: never;
    };

export type BreakpointProps = BreakpointRange & {
  children?: React.ReactNode;
};

const names = Object.keys(GRID_BREAKPOINTS) as Viewport[];

// One style per range: The lower breakpoint is included, the upper breakpoint
// is excluded (empty if there is no upper limit). Visible elements use
// "display: contents", so that the element does not affect the layout and its
// children are laid out as children of its parent.
const getKey = (lower: Viewport, upper: Viewport | '') => `${lower}-${upper}`;

const definitions: Record<string, Style> = {};

names.forEach((lower, lowerIndex) => {
  const hasLowerLimit = lowerIndex > 0;

  ['' as const, ...names.slice(lowerIndex + 1)].forEach((upper) => {
    let style: Style;

    if (hasLowerLimit && upper) {
      style = css`
        display: none;
        @include media-breakpoint-up(${lower}) {
          display: contents;
        }
        @include media-breakpoint-up(${upper}) {
          display: none;
        }
      `;
    } else if (hasLowerLimit) {
      style = css`
        display: none;
        @include media-breakpoint-up(${lower}) {
          display: contents;
        }
      `;
    } else if (upper) {
      style = css`
        display: contents;
        @include media-breakpoint-up(${upper}) {
          display: none;
        }
      `;
    } else {
      style = css`
        display: contents;
      `;
    }

    definitions[getKey(lower, upper)] = style;
  });
});

const styles = StyleSheet.create(definitions);

// Returns the lower breakpoint (included) and the upper breakpoint (excluded,
// empty if there is no upper limit) of the range.
const getRange = (range: BreakpointRange): [Viewport, Viewport | ''] => {
  if (range.up) {
    return [range.up, ''];
  }

  if (range.down) {
    return [names[0], range.down];
  }

  if (range.only) {
    return [range.only, names[names.indexOf(range.only) + 1] ?? ''];
  }

  if (range.between) {
    return range.between;
  }

  throw new Error('Breakpoint needs one of up, down, only or between.');
};

// Shows its children in a range of breakpoints only, like the breakpoint
// mixins of the same name (media-breakpoint-up, media-breakpoint-down, ...).
// On web it uses css media queries, so it works without JS (e.g. for
// server-side rendered pages). On native the children are mounted once they are
// visible for the first time (see useRevealed).
function Breakpoint(props: BreakpointProps & React.RefAttributes<ViewRef>) {
  const { ref, children, ...range } = props;

  const [lower, upper] = getRange(range as BreakpointRange);
  const key = getKey(lower, upper);

  if (!definitions[key]) {
    throw new Error(
      `Breakpoint range from ${lower} to ${upper} is empty. The upper breakpoint must be larger than the lower one.`,
    );
  }

  const revealed = useRevealed(lower, upper);

  return (
    <View ref={ref} style={styles[key]}>
      {revealed ? children : null}
    </View>
  );
}

export default Breakpoint;
