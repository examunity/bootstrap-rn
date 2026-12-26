import React from 'react';
import { StyleSheet as BaseStyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import { rgba } from '../../style/functions';
import { normalizeNumber } from '../../style/math';
import useReducedMotion from '../../hooks/useReducedMotion';

type ProgressStripesProps = {
  animated: boolean;
};

const getAnimation = (size: number) =>
  // Moves the stripes by one tile (progress-bar-stripes).
  BaseStyleSheet.create({
    stripes: {
      animationKeyframes: {
        from: { transform: 'translateX(0px)' },
        to: { transform: `translateX(-${size}px)` },
      },
      animationDuration: '1s',
      animationTimingFunction: 'linear',
      animationIterationCount: 'infinite',
    } as ViewStyle,
  }).stripes;

function ProgressStripes({ animated }: ProgressStripesProps) {
  const reducedMotion = useReducedMotion();

  const size = normalizeNumber(StyleSheet.value('progress-height'));
  const color = rgba(StyleSheet.value('white') as string, 0.15);

  return (
    <View
      style={[
        BaseStyleSheet.absoluteFill,
        {
          pointerEvents: 'none',
          right: -size,
          // @ts-expect-error web only property
          backgroundImage: `linear-gradient(45deg, ${color} 25%, transparent 25%, transparent 50%, ${color} 50%, ${color} 75%, transparent 75%, transparent)`,
          backgroundSize: `${size}px ${size}px`,
        },
        animated && !reducedMotion && getAnimation(size),
      ]}
    />
  );
}

export default ProgressStripes;
