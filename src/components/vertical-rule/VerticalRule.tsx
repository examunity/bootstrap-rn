import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import useCurrentColor from '../../hooks/useCurrentColor';
import getCurrentColorStyle from '../helpers/currentColorStyle';

export interface VerticalRuleProps extends Omit<ViewProps, 'children'> {}

const styles = StyleSheet.create({
  '.vr': css`
    // display: inline-block;
    align-self: stretch;
    width: $vr-border-width;
    min-height: $font-size-base; // 1em;
    // background-color: currentcolor;
    opacity: $hr-opacity;
  `,
});

function VerticalRule(props: VerticalRuleProps & React.RefAttributes<ViewRef>) {
  const { ref, style, ...elementProps } = props;

  const currentColor = useCurrentColor();

  const classes = getStyles(styles, ['.vr']);

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[getCurrentColorStyle(currentColor), classes, style]}
    />
  );
}

export default VerticalRule;
