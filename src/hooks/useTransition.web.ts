import { useEffect, useLayoutEffect, useState } from 'react';
import type { ViewStyle } from 'react-native';
import parseTransition from '../style/parseTransition';
import useReducedMotion from './useReducedMotion';
import useTransitionPhase from './useTransitionPhase';
import type { HiddenStyle, UseTransitionOptions } from './useTransition';

// The end of the css transition depends on the time of the next frame.
const TOLERANCE = 20;

// Web: Changes the styles only, the elements need a css transition.
export default function useTransition(
  visible: boolean,
  { transition, property }: UseTransitionOptions,
) {
  const reducedMotion = useReducedMotion();
  const { duration, delay } = parseTransition(transition, property);

  const [phase, finish] = useTransitionPhase(
    visible,
    duration + delay > 0 && !reducedMotion,
  );
  const [entered, setEntered] = useState(visible);

  useLayoutEffect(() => {
    if (phase === 'opening') {
      // The transition needs a computed style to start from.
      document.body.getBoundingClientRect();
    }

    setEntered(phase === 'opening' || phase === 'visible');
  }, [phase]);

  useEffect(() => {
    if (phase !== 'opening' && phase !== 'closing') {
      return undefined;
    }

    const timer = setTimeout(finish, duration + delay + TOLERANCE);

    return () => clearTimeout(timer);
  }, [phase, finish]);

  const shown = phase === 'visible' || (phase === 'opening' && entered);

  const getStyle = (hiddenStyle: HiddenStyle): ViewStyle | null =>
    shown ? null : (hiddenStyle as ViewStyle);

  return { mounted: phase !== 'hidden', phase, getStyle };
}
