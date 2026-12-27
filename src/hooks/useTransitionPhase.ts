import { useCallback, useState } from 'react';

export type TransitionPhase = 'hidden' | 'opening' | 'visible' | 'closing';

const getNextPhase = (
  phase: TransitionPhase,
  visible: boolean,
  animated: boolean,
): TransitionPhase => {
  if (visible) {
    if (phase === 'visible' || (phase === 'opening' && animated)) {
      return phase;
    }

    return animated ? 'opening' : 'visible';
  }

  if (phase === 'hidden' || (phase === 'closing' && animated)) {
    return phase;
  }

  return animated ? 'closing' : 'hidden';
};

// Keeps track of an element that opens and closes with a transition. There is
// no transition for elements that are visible from the beginning.
export default function useTransitionPhase(
  visible: boolean,
  animated: boolean,
): [TransitionPhase, () => void] {
  const [phase, setPhase] = useState<TransitionPhase>(
    visible ? 'visible' : 'hidden',
  );

  const nextPhase = getNextPhase(phase, visible, animated);

  // Updated while rendering, so that no frame with the old phase is shown.
  if (nextPhase !== phase) {
    setPhase(nextPhase);
  }

  const finish = useCallback(() => {
    setPhase((current) => {
      if (current === 'opening') {
        return 'visible';
      }

      return current === 'closing' ? 'hidden' : current;
    });
  }, []);

  return [nextPhase, finish];
}
