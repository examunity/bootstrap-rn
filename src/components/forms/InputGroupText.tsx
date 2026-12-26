import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import useInputGroup from './useInputGroup';

export interface InputGroupTextProps extends ViewProps {}

const styles = StyleSheet.create({
  '.input-group-text': css`
    display: flex;
    flex-direction: row; // added for bootstrap-rn
    align-items: center;
    padding: $input-group-addon-padding-y $input-group-addon-padding-x;
    background-color: $input-group-addon-bg;
    border: $input-border-width solid $input-group-addon-border-color;
    border-radius: $input-border-radius;
  `,
  '.input-group-text --text': css`
    font-size: $input-font-size; // Match inputs
    font-weight: $input-group-addon-font-weight;
    line-height: $input-font-size * $input-line-height;
    color: $input-group-addon-color;
    text-align: center;
    // white-space: nowrap;
  `,
  '.input-group-lg > .input-group-text': css`
    padding: $input-padding-y-lg $input-padding-x-lg;
    border-radius: $input-border-radius-lg;
  `,
  '.input-group-lg > .input-group-text --text': css`
    font-size: $input-font-size-lg;
    line-height: $input-font-size-lg * $input-line-height; // added for bootstrap-rn
  `,
  '.input-group-sm > .input-group-text': css`
    padding: $input-padding-y-sm $input-padding-x-sm;
    border-radius: $input-border-radius-sm;
  `,
  '.input-group-sm > .input-group-text --text': css`
    font-size: $input-font-size-sm;
    line-height: $input-font-size-sm * $input-line-height; // added for bootstrap-rn
  `,
});

function InputGroupText(
  props: InputGroupTextProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, style, textStyle, ...elementProps } = props;

  const { size, classes: groupClasses } = useInputGroup('text');

  const classes = getStyles(styles, [
    '.input-group-text',
    size && `.input-group-${size} > .input-group-text`,
  ]);
  const textClasses = getStyles(styles, [
    '.input-group-text --text',
    size && `.input-group-${size} > .input-group-text --text`,
  ]);

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[classes, groupClasses, style]}
      textStyle={[textClasses, textStyle]}
    >
      {children}
    </View>
  );
}

export default InputGroupText;
