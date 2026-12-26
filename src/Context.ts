import React from 'react';
import type { ExtendedStyle, Viewport } from './types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ModifierProps = any;

export type Modifier = (
  props: ModifierProps,
) => ModifierProps & React.RefAttributes<unknown>;

export type Modifiers = {
  useFormField?: Modifier;
  useTabbable?: Modifier;
  useActionable?: Modifier;
};

export type BootstrapRNContextType = {
  utilities: Record<string, ExtendedStyle>;
  modifiers: Modifiers;
  scrollbar: {
    hide: () => void;
    show: () => void;
    subscribe: (listener: () => void) => () => void;
    getOffset: () => number;
  };
  // The viewport is null until mounted on web, because it is unknown during
  // server-side rendering and hydration. On native it is known immediately.
  getViewport(): Viewport | null;
  isMounted(): boolean;
};

const Context = React.createContext<BootstrapRNContextType | null>(null);

Context.displayName = 'BootstrapRNContext';

export default Context;
