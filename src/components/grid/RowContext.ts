import { createContext } from 'react';
import type { Breakpoint } from './breakpointProps';

export type RowValues = Record<
  'cols' | 'gutter' | 'gutterX' | 'gutterY',
  Record<Breakpoint, unknown>
>;

const RowContext = createContext<RowValues | null>(null);

RowContext.displayName = 'RowContext';

export default RowContext;
