import React, { useEffect, useId, useState } from 'react';
import {
  Animated,
  Easing,
  LayoutChangeEvent,
  StyleSheet as BaseStyleSheet,
  View as BaseView,
} from 'react-native';
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg';
import StyleSheet from '../../../style/StyleSheet';
import useReducedMotion from '../../../hooks/useReducedMotion';
import AnimatedView from '../../helpers/AnimatedView';
import View, { ViewProps, ViewRef } from '../../View';
import type { PlaceholderAnimation } from '../PlaceholderAnimation';

export interface PlaceholdersViewProps extends ViewProps {
  animation?: PlaceholderAnimation;
}

const DURATION = 2000;

const ease = Easing.inOut(Easing.ease);

// Like in css, the easing is used for each half of the animation.
const EASINGS = {
  glow: (value: number) =>
    value < 0.5 ? ease(value * 2) / 2 : 0.5 + ease(value * 2 - 1) / 2,
  wave: Easing.linear,
};

// Runs from 0 to 1 repeatedly.
const useLoop = (name?: PlaceholderAnimation) => {
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!name) {
      return undefined;
    }

    progress.setValue(0);

    const animation = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: DURATION,
        easing: EASINGS[name],
        useNativeDriver: true,
      }),
    );

    animation.start();

    return () => animation.stop();
  }, [name, progress]);

  return progress;
};

const styles = BaseStyleSheet.create({
  wave: { overflow: 'hidden', pointerEvents: 'none' },
  tiles: { flexDirection: 'row' },
});

// Bootstrap uses a mask, which React Native doesn't have. So the band has the
// color of the background and is drawn on top of the placeholders.
function Wave({ progress }: { progress: Animated.Value }) {
  const id = useId();
  const [size, setSize] = useState({ width: 0, height: 0 });

  const color = StyleSheet.value('body-bg') as string;
  const opacity = StyleSheet.value('placeholder-opacity-min') as number;
  const tileWidth = size.width * 2;

  return (
    <BaseView
      style={[BaseStyleSheet.absoluteFill, styles.wave]}
      onLayout={(event: LayoutChangeEvent) => {
        const { width, height } = event.nativeEvent.layout;
        setSize({ width, height });
      }}
    >
      {tileWidth > 0 && (
        <Animated.View
          style={[
            styles.tiles,
            {
              left: -tileWidth,
              width: tileWidth * 2,
              height: size.height,
              transform: [
                {
                  translateX: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, tileWidth],
                  }),
                },
              ],
            },
          ]}
        >
          {[0, 1].map((tile) => (
            <Svg key={tile} width={tileWidth} height={size.height}>
              <Defs>
                <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0.55" stopColor={color} stopOpacity={0} />
                  <Stop offset="0.75" stopColor={color} stopOpacity={opacity} />
                  <Stop offset="0.95" stopColor={color} stopOpacity={0} />
                </LinearGradient>
              </Defs>
              <Rect width="100%" height="100%" fill={`url(#${id})`} />
            </Svg>
          ))}
        </Animated.View>
      )}
    </BaseView>
  );
}

function PlaceholdersView(
  props: PlaceholdersViewProps & React.RefAttributes<ViewRef>,
) {
  const { children, animation, style, ...elementProps } = props;

  const reducedMotion = useReducedMotion();
  const activeAnimation = reducedMotion ? undefined : animation;
  const progress = useLoop(activeAnimation);

  if (!activeAnimation) {
    return (
      <View {...elementProps} style={style}>
        {children}
      </View>
    );
  }

  if (activeAnimation === 'wave') {
    return (
      <View {...elementProps} style={style}>
        {children}
        <Wave progress={progress} />
      </View>
    );
  }

  // The placeholders have the maximum opacity, so this one is relative to it.
  const max = StyleSheet.value('placeholder-opacity-max') as number;
  const min = StyleSheet.value('placeholder-opacity-min') as number;

  const opacity = progress.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, min / max, 1],
  });

  return (
    <AnimatedView
      {...elementProps}
      style={[style, { opacity: opacity as unknown as number }]}
    >
      {children}
    </AnimatedView>
  );
}

export default PlaceholdersView;
