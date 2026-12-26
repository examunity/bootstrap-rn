import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Text, { TextProps, TextRef } from '../Text';
import { getStyles } from '../../utils';

export interface FigureCaptionProps extends TextProps {}

const styles = StyleSheet.create({
  '.figure-caption': css`
    font-size: $figure-caption-font-size;
    line-height: $figure-caption-font-size * $line-height-base; // added for bootstrap-rn
    color: $figure-caption-color;
  `,
});

function FigureCaption(
  props: FigureCaptionProps & React.RefAttributes<TextRef>,
) {
  const { ref, children, style, ...elementProps } = props;

  const classes = getStyles(styles, ['.figure-caption']);

  return (
    <Text {...elementProps} ref={ref} style={[classes, style]}>
      {children}
    </Text>
  );
}

export default FigureCaption;
