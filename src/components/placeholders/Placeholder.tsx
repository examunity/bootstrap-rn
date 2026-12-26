import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import useCurrentColor from '../../hooks/useCurrentColor';
import getCurrentColorStyle from '../helpers/currentColorStyle';
import View, { ViewProps, ViewRef } from '../View';

export interface PlaceholderProps extends ViewProps {
  size?: 'xs' | 'sm' | 'lg';
}

// Bootstrap uses em for the height. The margin is the space that a line of text
// has around the placeholder.
const styles = StyleSheet.create({
  '.placeholder': css`
    $space: $line-height-base - 1;
    $margin: $space * 0.5;

    // display: inline-block;
    min-height: $font-size-base;
    margin-top: $font-size-base * $margin; // added for bootstrap-rn
    margin-bottom: $font-size-base * $margin; // added for bootstrap-rn
    @include platform(web) {
      cursor: wait;
    }
    // background-color: currentcolor;
    opacity: $placeholder-opacity-max;
  `,
  '.placeholder-xs': css`
    $space: $line-height-base - 0.6;
    $margin: $space * 0.5;

    min-height: $font-size-base * 0.6;
    margin-top: $font-size-base * $margin; // added for bootstrap-rn
    margin-bottom: $font-size-base * $margin; // added for bootstrap-rn
  `,
  '.placeholder-sm': css`
    $space: $line-height-base - 0.8;
    $margin: $space * 0.5;

    min-height: $font-size-base * 0.8;
    margin-top: $font-size-base * $margin; // added for bootstrap-rn
    margin-bottom: $font-size-base * $margin; // added for bootstrap-rn
  `,
  '.placeholder-lg': css`
    $space: $line-height-base - 1.2;
    $margin: $space * 0.5;

    min-height: $font-size-base * 1.2;
    margin-top: $font-size-base * $margin; // added for bootstrap-rn
    margin-bottom: $font-size-base * $margin; // added for bootstrap-rn
  `,
});

// Use the utilities to set the width and color, e.g. "w-50 bg-primary".
function Placeholder(props: PlaceholderProps & React.RefAttributes<ViewRef>) {
  const { ref, size, style, ...elementProps } = props;

  const currentColor = useCurrentColor();

  const classes = getStyles(styles, [
    '.placeholder',
    size && `.placeholder-${size}`,
  ]);

  return (
    <View
      {...elementProps}
      ref={ref}
      aria-hidden
      style={[getCurrentColorStyle(currentColor), classes, style]}
    />
  );
}

export default Placeholder;
