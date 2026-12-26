import React from 'react';
import { StyleSheet as BaseStyleSheet } from 'react-native';
import type { ViewStyle } from 'react-native';
import StyleSheet from '../../../style/StyleSheet';
import useReducedMotion from '../../../hooks/useReducedMotion';
import View, { ViewRef } from '../../View';
import type { PlaceholdersViewProps } from './PlaceholdersView';

const getAnimation = (
  animation: NonNullable<PlaceholdersViewProps['animation']>,
) => {
  const max = StyleSheet.value('placeholder-opacity-max') as number;
  const min = StyleSheet.value('placeholder-opacity-min') as number;

  const animations = {
    // The placeholders have the maximum opacity, so this one is relative to it.
    glow: {
      animationKeyframes: { '50%': { opacity: min / max } },
      animationDuration: '2s',
      animationTimingFunction: 'ease-in-out',
      animationIterationCount: 'infinite',
    },
    wave: {
      maskImage: `linear-gradient(130deg, #000 55%, rgba(0, 0, 0, ${1 - min}) 75%, #000 95%)`,
      maskSize: '200% 100%',
      animationKeyframes: { '100%': { maskPosition: '-200% 0%' } },
      animationDuration: '2s',
      animationTimingFunction: 'linear',
      animationIterationCount: 'infinite',
    },
  };

  return BaseStyleSheet.create({
    placeholders: animations[animation] as ViewStyle,
  }).placeholders;
};

function PlaceholdersView(
  props: PlaceholdersViewProps & React.RefAttributes<ViewRef>,
) {
  const { animation, style, ...elementProps } = props;

  const reducedMotion = useReducedMotion();

  return (
    <View
      {...elementProps}
      style={[animation && !reducedMotion && getAnimation(animation), style]}
    />
  );
}

export default PlaceholdersView;
