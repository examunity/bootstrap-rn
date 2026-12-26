import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';

export interface CarouselItemProps extends ViewProps {
  // Time in milliseconds until the next item is shown, overrides the interval of
  // the carousel.
  // eslint-disable-next-line react/no-unused-prop-types
  interval?: number;
}

const styles = StyleSheet.create({
  '.carousel-item': css`
    position: relative;
    width: 100%;
  `,
});

function CarouselItem(props: CarouselItemProps & React.RefAttributes<ViewRef>) {
  // The interval is used by the carousel.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { ref, children, interval, style, ...elementProps } = props;

  const classes = getStyles(styles, ['.carousel-item']);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      {children}
    </View>
  );
}

export default CarouselItem;
