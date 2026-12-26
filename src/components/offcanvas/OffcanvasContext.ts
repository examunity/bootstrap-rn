import React from 'react';
import type { Viewport } from '../../types';

export type OffcanvasExpand = Exclude<Viewport, 'xs'>;

export interface OffcanvasContextProps {
  identifier: string;
  expand?: OffcanvasExpand;
}

const OffcanvasContext = React.createContext<OffcanvasContextProps | null>(
  null,
);

OffcanvasContext.displayName = 'OffcanvasContext';

export default OffcanvasContext;
