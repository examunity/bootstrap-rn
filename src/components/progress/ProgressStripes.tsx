import React, { useEffect, useId, useState } from 'react';
import { Animated, Easing, StyleSheet as BaseStyleSheet } from 'react-native';
import { Defs, Path, Pattern, Rect, Svg } from 'react-native-svg';
import StyleSheet from '../../style/StyleSheet';
import { rgba } from '../../style/functions';
import { normalizeNumber } from '../../style/math';
import useReducedMotion from '../../hooks/useReducedMotion';

type ProgressStripesProps = {
  animated: boolean;
};

const DURATION = 1000;

// Same as the linear gradient of the gradient-striped mixin.
function ProgressStripes({ animated }: ProgressStripesProps) {
  const id = useId();
  const reducedMotion = useReducedMotion();
  const [progress] = useState(() => new Animated.Value(0));

  const size = normalizeNumber(StyleSheet.value('progress-height'));
  const half = size / 2;
  const color = rgba(StyleSheet.value('white') as string, 0.15);
  const active = animated && !reducedMotion;

  useEffect(() => {
    if (!active) {
      return undefined;
    }

    progress.setValue(0);

    const animation = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: DURATION,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    animation.start();

    return () => animation.stop();
  }, [active, progress]);

  return (
    <Animated.View
      style={[
        BaseStyleSheet.absoluteFill,
        {
          pointerEvents: 'none',
          right: -size,
          transform: [
            {
              translateX: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -size],
              }),
            },
          ],
        },
      ]}
    >
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern
            id={id}
            width={size}
            height={size}
            patternUnits="userSpaceOnUse"
          >
            <Path
              fill={color}
              d={`M0 ${half}L${half} ${size}H0ZM0 0H${half}L${size} ${half}V${size}Z`}
            />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

export default ProgressStripes;
