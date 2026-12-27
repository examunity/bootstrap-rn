import { useRef } from 'react';

// Returns the last value of the visible element while it closes, e.g. its
// position, which is not calculated anymore.
export default function useLastVisible<T>(value: T, visible: boolean): T {
  const ref = useRef(value);

  if (visible) {
    ref.current = value;
  }

  return ref.current;
}
