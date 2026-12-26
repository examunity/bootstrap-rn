import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  Platform,
  StyleSheet as BaseStyleSheet,
} from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import CarouselCaption from './CarouselCaption';
import CarouselControl from './CarouselControl';
import CarouselIndicators from './CarouselIndicators';
import CarouselItem, { CarouselItemProps } from './CarouselItem';
import useCarousel, { CarouselTransition } from './useCarousel';

export interface CarouselLabels {
  previous: string;
  next: string;
  item: (position: number) => string;
}

export interface CarouselProps extends ViewProps {
  defaultIndex?: number;
  index?: number;
  onChange?: (index: number) => void;
  controls?: boolean;
  indicators?: boolean;
  // Fades the items instead of sliding them.
  fade?: boolean;
  // Time in milliseconds until the next item is shown automatically.
  interval?: number;
  // Stops the interval while the mouse is over the carousel (web).
  pauseOnHover?: boolean;
  // Continues with the first item after the last one.
  wrap?: boolean;
  // Changes the item with swipe gestures.
  touch?: boolean;
  // Labels of the buttons for screen readers.
  labels?: Partial<CarouselLabels>;
}

const SWIPE_THRESHOLD = 40;
const MOVE_THRESHOLD = 10;

const LABELS: CarouselLabels = {
  previous: 'Previous',
  next: 'Next',
  item: (position) => `Slide ${position}`,
};

const styles = StyleSheet.create({
  '.carousel': css`
    position: relative;
  `,
  '.carousel-inner': css`
    position: relative;
    width: 100%;
    overflow: hidden;
  `,
});

const itemStyles = BaseStyleSheet.create({
  hidden: { display: 'none' },
  // The current item defines the height.
  previous: { position: 'absolute', top: 0, left: 0, right: 0 },
  front: { zIndex: 1 },
});

const getItemStyle = (
  index: number,
  { current, previous, direction }: CarouselTransition,
  progress: Animated.Value,
  width: number,
  fade: boolean,
) => {
  if (index !== current && index !== previous) {
    return itemStyles.hidden;
  }

  const isPrevious = index === previous && index !== current;

  if (previous === null) {
    return null;
  }

  if (fade) {
    return isPrevious
      ? itemStyles.previous
      : [itemStyles.front, { opacity: progress }];
  }

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: isPrevious ? [0, -direction * width] : [direction * width, 0],
  });

  return [isPrevious && itemStyles.previous, { transform: [{ translateX }] }];
};

function Carousel(props: CarouselProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    defaultIndex = 0,
    index: controlledIndex,
    onChange,
    controls = true,
    indicators = true,
    fade = false,
    interval,
    pauseOnHover = true,
    wrap = true,
    touch = true,
    labels,
    style,
    ...elementProps
  } = props;

  const items = React.Children.toArray(children).filter(
    (child): child is React.ReactElement<CarouselItemProps> =>
      React.isValidElement(child),
  );

  const [width, setWidth] = useState(0);
  const [hovered, setHovered] = useState(false);

  const { index, setIndex, transition, progress, canMove, move } = useCarousel({
    count: items.length,
    defaultIndex,
    controlledIndex,
    onChange,
    wrap,
    getInterval: (current) => items[current]?.props.interval ?? interval,
    paused: pauseOnHover && hovered,
  });

  // The handlers are created once, but need the current functions.
  const stateRef = useRef({ move, touch });
  stateRef.current = { move, touch };

  const responder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, { dx, dy }) =>
          stateRef.current.touch &&
          Math.abs(dx) > MOVE_THRESHOLD &&
          Math.abs(dx) > Math.abs(dy),
        onPanResponderRelease: (_, { dx }) => {
          if (Math.abs(dx) > SWIPE_THRESHOLD) {
            stateRef.current.move(dx < 0 ? 1 : -1);
          }
        },
      }),
    [],
  );

  const classes = getStyles(styles, ['.carousel']);
  const innerClasses = getStyles(styles, ['.carousel-inner']);

  const { previous, next, item: getItemLabel } = { ...LABELS, ...labels };

  const hoverProps =
    Platform.OS === 'web'
      ? {
          onMouseEnter: () => setHovered(true),
          onMouseLeave: () => setHovered(false),
        }
      : undefined;

  return (
    <View {...hoverProps} {...elementProps} ref={ref} style={[classes, style]}>
      <View
        {...responder.panHandlers}
        onLayout={(event: LayoutChangeEvent) => {
          setWidth(event.nativeEvent.layout.width);
        }}
        style={innerClasses}
      >
        {items.map((item, i) => (
          <Animated.View
            key={item.key}
            style={getItemStyle(i, transition, progress, width, fade)}
          >
            {item}
          </Animated.View>
        ))}
      </View>
      {indicators && (
        <CarouselIndicators
          count={items.length}
          activeIndex={index}
          getLabel={getItemLabel}
          onSelect={setIndex}
        />
      )}
      {controls && (
        <>
          <CarouselControl
            direction="prev"
            label={previous}
            onPress={() => move(-1)}
            disabled={!canMove(-1)}
          />
          <CarouselControl
            direction="next"
            label={next}
            onPress={() => move(1)}
            disabled={!canMove(1)}
          />
        </>
      )}
    </View>
  );
}

export default Object.assign(Carousel, {
  Item: CarouselItem,
  Caption: CarouselCaption,
});
