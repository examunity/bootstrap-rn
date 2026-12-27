import { use, useMemo } from 'react';
import { Platform } from 'react-native';
import invariant from 'tiny-invariant';
import { BOOTSTRAP_RN_STYLE } from '../style/constants';
import cascadeStyle from '../style/cascadeStyle';
import { unmountedMedia } from '../style/media';
import Context from '../Context';
import ViewportContext from '../ViewportContext';
import type {
  StyleProp,
  StyleName,
  InteractionState,
  ExtendedStyleType,
  BaseStyle,
} from '../types';
import useForcedContext from './useForcedContext';

type FalsyValue = false | undefined | null | '' | 0;

const normalize = <T>(style: T | T[]): T[] => {
  if (!Array.isArray(style)) {
    return [style];
  }

  return style
    .filter((val: T | FalsyValue): val is T => !!val)
    .reduce((res, val) => [...res, ...normalize(val)], []);
};

// Function styles that were not created by css, e.g. ({ media }) => ({ ... }).
const isCustomFunction = (value: unknown) =>
  typeof value === 'function' &&
  (value as { $$typeof?: symbol }).$$typeof !== BOOTSTRAP_RN_STYLE;

// Returns a function that resolves the style for an interaction state. The
// media handler is added here.
export default function useStyle<T extends BaseStyle>(
  style: StyleProp<ExtendedStyleType<T>>,
  styleName?: StyleName,
) {
  const { utilities: utilitiesStyles } = useForcedContext(Context);

  const utilities = useMemo(() => {
    if (!styleName) {
      return null;
    }

    return styleName.split(' ').filter((name) => {
      if (!utilitiesStyles[name]) {
        // eslint-disable-next-line no-console
        console.warn(`Unknown utility style "${name}".`);

        return false;
      }

      return true;
    });
  }, [styleName, utilitiesStyles]);

  // The styles are resolved on every render, as they depend on the active
  // theme (see StyleSheet.build).
  const styles = normalize(
    utilities
      ? [style, ...utilities.map((name) => utilitiesStyles[name])]
      : style,
  );

  // On web css media queries are used, so components don't need to be rendered
  // again when the viewport changes (e.g. all of them after hydration). Only
  // custom functions need the media handler. In contrast to other hooks, use can
  // be called conditionally.
  const needsMedia = Platform.OS !== 'web' || styles.some(isCustomFunction);
  const viewportContext = needsMedia ? use(ViewportContext) : null;

  invariant(
    !needsMedia || viewportContext,
    `Failed to get context "${ViewportContext.displayName}".`,
  );

  const media = viewportContext?.media ?? unmountedMedia;

  return ({ interaction }: Pick<InteractionState, 'interaction'> = {}) => {
    const state = { interaction, media };
    const basicStyles: T[] = [];
    const interactionStyles: T[] = [];

    styles.forEach((value) => {
      // @ts-expect-error $$typeof is defined on InteractionStyle<T> but somehow leads to this error.
      if (value && value.$$typeof === BOOTSTRAP_RN_STYLE) {
        // Style is a bootstrap style that contains basic and interaction styles.
        // @ts-expect-error $$typeof is defined on InteractionStyle<T> but somehow leads to this error.
        const [resolvedBasicStyles, resolvedInteractionStyles] = value(state);

        basicStyles.push(...(resolvedBasicStyles as T[]));
        interactionStyles.push(...(resolvedInteractionStyles as T[]));
      } else if (typeof value === 'function') {
        // Style is some other custom function type style.
        basicStyles.push(value(state) as T);
      } else {
        // Style is basic object style.
        basicStyles.push(value as T);
      }
    });

    // Put basic styles first, then interaction styles for hover, focus, pressed.
    // On web, the array order is applied to css classes of media queries.
    return cascadeStyle([...basicStyles, ...interactionStyles]);
  };
}
