import { useMemo } from 'react';
import useControlledState from '../../hooks/useControlledState';

export type AccordionTarget = string | string[] | null;

const toArray = (target: AccordionTarget) =>
  target === null ? [] : [target].flat();

export default function useAccordion(
  defaultActiveTarget: AccordionTarget,
  controlledActiveTarget: AccordionTarget | undefined,
  onChange: ((targets: string[]) => void) | undefined,
  alwaysOpen: boolean,
  flush: boolean,
) {
  // An empty array closes all items, null would be uncontrolled.
  const [activeTargets, setActiveTargets] = useControlledState<string[]>(
    toArray(defaultActiveTarget),
    controlledActiveTarget === undefined
      ? undefined
      : toArray(controlledActiveTarget),
    onChange,
  );

  return useMemo(
    () => ({
      activeTargets,
      flush,
      toggle(target: string) {
        const others = alwaysOpen
          ? activeTargets.filter((item) => item !== target)
          : [];

        setActiveTargets(
          activeTargets.includes(target) ? others : [...others, target],
        );
      },
    }),
    [activeTargets.join(), setActiveTargets, alwaysOpen, flush],
  );
}
