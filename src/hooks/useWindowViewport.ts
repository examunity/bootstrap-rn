import { useState, useEffect } from 'react';
import { Dimensions, Platform, ScaledSize } from 'react-native';
import StyleSheet from '../style/StyleSheet';
import type { Viewport } from '../types';

interface Breakpoints {
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

type DimensionType = { window: ScaledSize };

const calculateViewport = (breakpoints: Breakpoints, width: number) => {
  if (width < breakpoints.sm) {
    return 'xs';
  }
  if (width < breakpoints.md) {
    return 'sm';
  }
  if (width < breakpoints.lg) {
    return 'md';
  }
  if (width < breakpoints.xl) {
    return 'lg';
  }
  if (width < breakpoints.xxl) {
    return 'xl';
  }
  return 'xxl';
};

const getWidth = (dimensions: DimensionType) => {
  // Use web api on web because of issue #38:
  // https://github.com/examunity/bootstrap-rn/issues/38
  if (Platform.OS === 'web') {
    return Math.max(
      document.documentElement.clientWidth || 0,
      window.innerWidth || 0,
    );
  }

  return dimensions.window.width;
};

export default function useWindowViewport() {
  const breakpoints = StyleSheet.value('grid-breakpoints');

  // On native the viewport is known immediately. On web it is determined after
  // mounting, so that the initial render matches the server-side rendering.
  const [viewport, setViewport] = useState<Viewport | null>(() =>
    Platform.OS === 'web'
      ? null
      : calculateViewport(breakpoints, Dimensions.get('window').width),
  );

  const handleChange = (dimensions: DimensionType) => {
    const width = getWidth(dimensions);
    const nextViewport = calculateViewport(breakpoints, width);

    setViewport(nextViewport);
  };

  useEffect(() => {
    // Determine viewport after mounting (web) or in case it changed meanwhile.
    handleChange({ window: Dimensions.get('window') });

    const subscription = Dimensions.addEventListener('change', handleChange);

    return () => {
      subscription.remove();
    };
  }, []);

  return viewport;
}
