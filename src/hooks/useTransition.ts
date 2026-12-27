import { useLayoutEffect, useState } from 'react';
import { Animated } from 'react-native';
import type { ViewStyle } from 'react-native';
import parseTransition from '../style/parseTransition';
import useReducedMotion from './useReducedMotion';
import useTransitionPhase, { type TransitionPhase } from './useTransitionPhase';

export type UseTransitionOptions = {
  // Css transition, e.g. "opacity 0.15s linear".
  transition: unknown;
  property: 'opacity' | 'transform' | 'height';
  // Whether the element can open already, e.g. after its size is measured.
  ready?: boolean;
};

export type HiddenStyle = {
  opacity?: number;
  transform?: Record<string, number | string>[];
};

export type UseTransitionResult = {
  // Whether the element has to be rendered.
  mounted: boolean;
  phase: TransitionPhase;
  // Returns the style for the current state of the transition. The opacity of
  // the visible element is only used on native, on web it is set by css.
  getStyle: (hiddenStyle: HiddenStyle, opacity?: number) => ViewStyle | null;
  // From 0 (hidden) to 1 (visible), only available on native.
  progress: Animated.Value;
};

// Value of a transform function that has no effect.
const getIdentity = (name: string, value: number | string) => {
  if (typeof value === 'string') {
    return value.replace(/^[+-]?[\d.]+/, name.startsWith('scale') ? '1' : '0');
  }

  return name.startsWith('scale') ? 1 : 0;
};

// Native: Animates the styles with the Animated API (see useTransition.web.ts).
export default function useTransition(
  visible: boolean,
  { transition, property, ready = true }: UseTransitionOptions,
): UseTransitionResult {
  const reducedMotion = useReducedMotion();
  const { duration, delay, easing } = parseTransition(transition, property);

  const [phase, finish] = useTransitionPhase(
    visible,
    duration + delay > 0 && !reducedMotion,
  );
  const [progress] = useState(() => new Animated.Value(visible ? 1 : 0));

  useLayoutEffect(() => {
    if (phase === 'visible' || phase === 'hidden') {
      progress.setValue(phase === 'visible' ? 1 : 0);
      return undefined;
    }

    if (phase === 'opening' && !ready) {
      return undefined;
    }

    const animation = Animated.timing(progress, {
      toValue: phase === 'opening' ? 1 : 0,
      duration,
      delay,
      easing,
      // The native driver doesn't support layout properties.
      useNativeDriver: property !== 'height',
    });

    animation.start(({ finished }) => {
      if (finished) {
        finish();
      }
    });

    return () => animation.stop();
    // A changed transition is used the next time.
  }, [phase, ready, progress, finish]);

  const interpolate = <T extends number | string>(from: T, to: T) =>
    progress.interpolate({
      inputRange: [0, 1],
      outputRange: [from, to] as number[] | string[],
    });

  const getStyle = (hiddenStyle: HiddenStyle, opacity = 1) => {
    const style: Record<string, unknown> = {};

    if (hiddenStyle.opacity !== undefined) {
      style.opacity = interpolate(hiddenStyle.opacity, opacity);
    }

    if (hiddenStyle.transform) {
      style.transform = hiddenStyle.transform.map((item) => {
        const [[name, value]] = Object.entries(item);

        return { [name]: interpolate(value, getIdentity(name, value)) };
      });
    }

    return style as ViewStyle;
  };

  return { mounted: phase !== 'hidden', phase, getStyle, progress };
}
