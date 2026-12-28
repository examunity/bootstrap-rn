import React from 'react';
import type { MediaHandler, Viewport } from './types';

export type ViewportContextType = {
  // The viewport is null until mounted on web, because it is unknown during
  // server-side rendering and hydration. On native it is known immediately.
  viewport: Viewport | null;
  // Works as soon as the viewport is known, so on native also before mounting.
  // For internal use only, see useViewport for the public hook.
  media: MediaHandler;
  mounted: boolean;
};

// Separated from Context, so that only components that depend on the viewport
// are rendered again when it changes (on web also after hydration).
const ViewportContext = React.createContext<ViewportContextType | null>(null);

ViewportContext.displayName = 'BootstrapRNViewportContext';

export default ViewportContext;
