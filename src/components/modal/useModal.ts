import { useId, useMemo } from 'react';
import type { ModalFullscreen } from './ModalContext';

export default function useModal(
  scrollable: boolean,
  fullscreen: ModalFullscreen,
) {
  const identifier = useId();

  return useMemo(
    () => ({
      identifier,
      scrollable,
      fullscreen,
    }),
    [identifier, scrollable, fullscreen],
  );
}
