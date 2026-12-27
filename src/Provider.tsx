import React, { useEffect, useMemo, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import useWindowViewport from './hooks/useWindowViewport';
import useScrollbarEffects from './hooks/useScrollbarEffects';
import Context, { Modifiers } from './Context';
import ViewportContext from './ViewportContext';
import { createMediaHandler } from './style/media';
import type { ExtendedStyle } from './types';

type ProviderProps = {
  children: React.ReactNode;
  utilities?: Record<string, ExtendedStyle>;
  modifiers?: Modifiers;
};

// Constants, because new objects would change the context on every render.
const NO_UTILITIES = {};
const NO_MODIFIERS = {};

function Provider({
  children,
  utilities = NO_UTILITIES,
  modifiers = NO_MODIFIERS,
}: ProviderProps) {
  const viewport = useWindowViewport();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollbar = useScrollbarEffects();

  const context = useMemo(
    () => ({
      utilities,
      modifiers,
      scrollbar,
    }),
    [utilities, modifiers, scrollbar],
  );

  const media = useMemo(() => createMediaHandler(viewport), [viewport]);

  const viewportContext = useMemo(
    () => ({ viewport, media, mounted }),
    [viewport, media, mounted],
  );

  return (
    <Context.Provider value={context}>
      <ViewportContext.Provider value={viewportContext}>
        <SafeAreaProvider>{children}</SafeAreaProvider>
      </ViewportContext.Provider>
    </Context.Provider>
  );
}

export default Provider;
