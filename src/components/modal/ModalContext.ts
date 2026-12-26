import React from 'react';
import type { Viewport } from '../../types';

export type ModalFullscreen = boolean | `${Exclude<Viewport, 'xs'>}-down`;

export interface ModalContextProps {
  identifier: string;
  scrollable: boolean;
  fullscreen: ModalFullscreen;
}

const ModalContext = React.createContext<ModalContextProps | null>(null);

ModalContext.displayName = 'ModalContext';

export default ModalContext;
