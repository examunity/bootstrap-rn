import { infix } from '../../theme/breakpoints';
import type { GRID_BREAKPOINTS } from '../../theme/proxies';
import type { ModalFullscreen } from './ModalContext';

// Name of the class for a breakpoint, e.g. ".modal-fullscreen-sm-down".
export const getBreakpointName = (breakpoint: keyof typeof GRID_BREAKPOINTS) =>
  breakpoint === 'xs'
    ? '.modal-fullscreen'
    : `.modal-fullscreen${infix(breakpoint)}-down`;

export default function getFullscreenName(fullscreen: ModalFullscreen) {
  if (!fullscreen) {
    return null;
  }

  return fullscreen === true
    ? '.modal-fullscreen'
    : `.modal-fullscreen-${fullscreen}`;
}
