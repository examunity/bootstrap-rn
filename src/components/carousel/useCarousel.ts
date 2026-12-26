import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import useControlledState from '../../hooks/useControlledState';
import useReducedMotion from '../../hooks/useReducedMotion';

type UseCarouselOptions = {
  count: number;
  defaultIndex: number;
  controlledIndex?: number;
  onChange?: (index: number) => void;
  wrap: boolean;
  // Time until the item after the current one is shown, or undefined.
  getInterval: (index: number) => number | undefined;
  paused: boolean;
};

export type CarouselTransition = {
  current: number;
  // The item that is replaced, null if there is no animation.
  previous: number | null;
  // Moves the items to the left (1) or to the right (-1).
  direction: 1 | -1;
};

const parseDuration = (value: string) =>
  parseFloat(value) * (value.endsWith('ms') ? 1 : 1000);

export default function useCarousel({
  count,
  defaultIndex,
  controlledIndex,
  onChange,
  wrap,
  getInterval,
  paused,
}: UseCarouselOptions) {
  const reducedMotion = useReducedMotion();
  const [progress] = useState(() => new Animated.Value(1));
  const directionRef = useRef<1 | -1 | null>(null);

  const [index, setIndex] = useControlledState(
    defaultIndex,
    controlledIndex,
    onChange,
  );

  const [transition, setTransition] = useState<CarouselTransition>({
    current: index,
    previous: null,
    direction: 1,
  });

  // Start a transition if the index changed, by the user or by the props.
  if (transition.current !== index) {
    setTransition({
      current: index,
      previous: reducedMotion ? null : transition.current,
      direction: directionRef.current ?? (index > transition.current ? 1 : -1),
    });
  }

  useLayoutEffect(() => {
    directionRef.current = null;

    if (transition.previous === null) {
      return undefined;
    }

    progress.setValue(0);

    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: parseDuration(
        String(StyleSheet.value('carousel-transition-duration')),
      ),
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: Platform.OS !== 'web',
    });

    animation.start(({ finished }) => {
      if (finished) {
        setTransition((value) => ({ ...value, previous: null }));
      }
    });

    return () => animation.stop();
  }, [transition.current, transition.previous, progress]);

  const canMove = (offset: 1 | -1) =>
    count > 1 && (wrap || (index + offset >= 0 && index + offset < count));

  const move = (offset: 1 | -1) => {
    if (!canMove(offset)) {
      return;
    }

    directionRef.current = offset;
    setIndex((index + offset + count) % count);
  };

  // The timer needs the current function, but should not start again with it.
  const moveRef = useRef(move);
  moveRef.current = move;

  const interval = getInterval(index);

  useEffect(() => {
    if (!interval || paused) {
      return undefined;
    }

    const timer = setTimeout(() => moveRef.current(1), interval);

    return () => clearTimeout(timer);
  }, [interval, paused, index]);

  return { index, setIndex, transition, progress, canMove, move };
}
