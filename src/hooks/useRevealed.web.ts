import type { Viewport } from '../types';

// Web: Children are always mounted, because css media queries decide whether
// they are visible and the viewport is unknown during server-side rendering.
export default function useRevealed(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _lower: Viewport,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _upper: Viewport | '',
) {
  return true;
}
