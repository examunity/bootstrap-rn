import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import type { ThemeVariables } from '../../types';

export interface CarouselCaptionProps extends ViewProps {}

const getSpace = (t: ThemeVariables) =>
  `${(100 - parseFloat(t['carousel-caption-width'])) * 0.5}%`;

const styles = StyleSheet.create({
  '.carousel-caption': css`
    position: absolute;
    right: ${getSpace};
    bottom: $carousel-caption-spacer;
    left: ${getSpace};
    padding-top: $carousel-caption-padding-y;
    padding-bottom: $carousel-caption-padding-y;
  `,
  '.carousel-caption --text': css`
    color: $carousel-caption-color;
    text-align: center;
  `,
});

function CarouselCaption(
  props: CarouselCaptionProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, style, textStyle, ...elementProps } = props;

  const classes = getStyles(styles, ['.carousel-caption']);
  const textClasses = getStyles(styles, ['.carousel-caption --text']);

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      {children}
    </View>
  );
}

export default CarouselCaption;
