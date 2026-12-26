import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Text, { TextProps, TextRef } from '../Text';
import { getStyles } from '../../utils';

export interface BlockquoteFooterProps extends TextProps {}

const styles = StyleSheet.create({
  '.blockquote-footer': css`
    margin-top: -$blockquote-margin-y;
    margin-bottom: $blockquote-margin-y;
    font-size: $blockquote-footer-font-size;
    line-height: $blockquote-footer-font-size * $line-height-base; // added for bootstrap-rn
    color: $blockquote-footer-color;
  `,
});

function BlockquoteFooter(
  props: BlockquoteFooterProps & React.RefAttributes<TextRef>,
) {
  const { ref, children, style, ...elementProps } = props;

  const classes = getStyles(styles, ['.blockquote-footer']);

  return (
    <Text {...elementProps} ref={ref} style={[classes, style]}>
      {'\u2014\u00A0'}
      {children}
    </Text>
  );
}

export default BlockquoteFooter;
