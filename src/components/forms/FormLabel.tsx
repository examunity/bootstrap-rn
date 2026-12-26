import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Label, { LabelProps } from '../Label';
import { getStyles } from '../../utils';
import type { ViewRef } from '../View';

export interface FormLabelProps extends LabelProps {
  // Aligns the label with an input next to it, optionally with a size.
  column?: boolean | 'sm' | 'lg';
}

const styles = StyleSheet.create({
  '.form-label': css`
    margin-bottom: $form-label-margin-bottom;
  `,
  '.form-label --text': css`
    font-size: $form-label-font-size;
    line-height: $form-label-font-size * $line-height-base; // added for bootstrap-rn
    font-style: $form-label-font-style;
    font-weight: $form-label-font-weight;
    color: $form-label-color;
  `,
  '.col-form-label': css`
    padding-top: $input-padding-y + $input-border-width;
    padding-bottom: $input-padding-y + $input-border-width;
    margin-bottom: 0; // Override the "<legend>" default
  `,
  '.col-form-label --text': css`
    font-style: $form-label-font-style;
    font-weight: $form-label-font-weight;
    line-height: $font-size-base * $input-line-height;
    color: $form-label-color;
  `,
  '.col-form-label-lg': css`
    padding-top: $input-padding-y-lg + $input-border-width;
    padding-bottom: $input-padding-y-lg + $input-border-width;
  `,
  '.col-form-label-lg --text': css`
    font-size: $input-font-size-lg;
    line-height: $input-font-size-lg * $input-line-height; // added for bootstrap-rn
  `,
  '.col-form-label-sm': css`
    padding-top: $input-padding-y-sm + $input-border-width;
    padding-bottom: $input-padding-y-sm + $input-border-width;
  `,
  '.col-form-label-sm --text': css`
    font-size: $input-font-size-sm;
    line-height: $input-font-size-sm * $input-line-height; // added for bootstrap-rn
  `,
});

function FormLabel(props: FormLabelProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    column = false,
    style,
    textStyle,
    ...elementProps
  } = props;

  const classes = getStyles(styles, [
    column ? '.col-form-label' : '.form-label',
    typeof column === 'string' && `.col-form-label-${column}`,
  ]);
  const textClasses = getStyles(styles, [
    column ? '.col-form-label --text' : '.form-label --text',
    typeof column === 'string' && `.col-form-label-${column} --text`,
  ]);

  return (
    <Label
      {...elementProps}
      ref={ref}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      {children}
    </Label>
  );
}

export default FormLabel;
