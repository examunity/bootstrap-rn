import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import BlockquoteFooter from './BlockquoteFooter';

export interface BlockquoteProps extends ViewProps {}

const styles = StyleSheet.create({
  blockquote: css`
    margin-bottom: $blockquote-margin-y;
  `,
  'blockquote --text': css`
    font-size: $blockquote-font-size;
    line-height: $blockquote-font-size * $line-height-base; // added for bootstrap-rn
  `,
});

function Blockquote(props: BlockquoteProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, textStyle, ...elementProps } = props;

  const classes = getStyles(styles, ['blockquote']);

  const textClasses = getStyles(styles, ['blockquote --text']);

  // Accessiblity role blockquote is only supported on web.
  const role = Platform.OS === 'web' ? 'blockquote' : undefined;

  return (
    <View
      {...elementProps}
      ref={ref}
      // @ts-expect-error web only role
      role={role}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      {children}
    </View>
  );
}

export default Object.assign(Blockquote, {
  Footer: BlockquoteFooter,
});
