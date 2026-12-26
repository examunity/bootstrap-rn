import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Pressable from '../Pressable';
import View from '../View';
import { getStyles } from '../../utils';

type CarouselIndicatorsProps = {
  count: number;
  activeIndex: number;
  getLabel: (position: number) => string;
  onSelect: (index: number) => void;
  testID?: string;
};

const styles = StyleSheet.create({
  '.carousel-indicators': css`
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 2;
    display: flex;
    flex-direction: row; // added for bootstrap-rn
    justify-content: center;
    padding: 0;
    // Use the .carousel-control's width as margin so we don't overlay those
    margin-right: $carousel-control-width;
    margin-bottom: 1rem;
    margin-left: $carousel-control-width;
  `,
  // Bootstrap uses transparent borders for the hit area.
  '.carousel-indicators [data-bs-target]': css`
    flex: 0 1 auto;
    width: $carousel-indicator-width;
    padding: $carousel-indicator-hit-area-height 0;
    margin-right: $carousel-indicator-spacer;
    margin-left: $carousel-indicator-spacer;
    opacity: $carousel-indicator-opacity;
    // @include transition($carousel-indicator-transition);
  `,
  '.carousel-indicators .active': css`
    opacity: $carousel-indicator-active-opacity;
  `,
  '.carousel-indicators [data-bs-target] (bar)': css`
    height: $carousel-indicator-height;
    background-color: $carousel-indicator-active-bg;
  `,
});

// The attribute aria-current is only supported on web.
const getActiveProps = (active: boolean) =>
  Platform.OS === 'web'
    ? { 'aria-current': active }
    : { 'aria-selected': active };

function CarouselIndicators(props: CarouselIndicatorsProps) {
  const { count, activeIndex, getLabel, onSelect, testID } = props;

  const classes = getStyles(styles, ['.carousel-indicators']);
  const barClasses = getStyles(styles, [
    '.carousel-indicators [data-bs-target] (bar)',
  ]);

  return (
    <View style={classes} testID={testID}>
      {Array.from({ length: count }, (_, index) => (
        <Pressable
          key={index}
          aria-label={getLabel(index + 1)}
          {...getActiveProps(index === activeIndex)}
          role="button"
          onPress={() => onSelect(index)}
          style={getStyles(styles, [
            '.carousel-indicators [data-bs-target]',
            index === activeIndex && '.carousel-indicators .active',
          ])}
        >
          <View style={barClasses} />
        </Pressable>
      ))}
    </View>
  );
}

export default CarouselIndicators;
