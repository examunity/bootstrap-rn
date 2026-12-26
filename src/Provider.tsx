import React, { useEffect, useMemo, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import useWindowViewport from './hooks/useWindowViewport';
import useScrollbarEffects from './hooks/useScrollbarEffects';
import Context, { Modifiers } from './Context';
import type { ExtendedStyle } from './types';

type ProviderProps = {
  children: React.ReactNode;
  utilities?: Record<string, ExtendedStyle>;
  modifiers?: Modifiers;
};

function Provider({ children, utilities = {}, modifiers = {} }: ProviderProps) {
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
      getViewport() {
        return viewport;
      },
      isMounted() {
        return mounted;
      },
    }),
    [utilities, modifiers, scrollbar, viewport, mounted],
  );

  return (
    <Context.Provider value={context}>
      <SafeAreaProvider>{children}</SafeAreaProvider>
    </Context.Provider>
  );
}

export default Provider;
