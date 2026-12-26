import { useId, useMemo } from 'react';
import type { OffcanvasExpand } from './OffcanvasContext';

export default function useOffcanvas(expand?: OffcanvasExpand) {
  const identifier = useId();

  return useMemo(
    () => ({
      identifier,
      expand,
    }),
    [identifier, expand],
  );
}
