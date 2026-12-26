import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';

export interface CardImageOverlayProps extends ViewProps {}

const styles = StyleSheet.create({
  '.card-img-overlay': css`
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    padding: $card-img-overlay-padding;
    border-radius: $card-inner-border-radius;
  `,
});

function CardImageOverlay(
  props: CardImageOverlayProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, style, ...elementProps } = props;

  const classes = getStyles(styles, ['.card-img-overlay']);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      {children}
    </View>
  );
}

export default CardImageOverlay;
