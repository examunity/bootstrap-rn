import React, { useMemo, useState } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { rgba } from '../../style/functions';
import Label from '../Label';
import Text from '../Text';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import type { ThemeVariables } from '../../types';
import FloatingLabelContext, {
  FloatingLabelState,
} from './FloatingLabelContext';
import useInputGroup from './useInputGroup';

export interface FloatingLabelProps extends ViewProps {
  // A single Input or Picker.
  children: React.ReactNode;
  label: string;
  // Id of the input (web).
  htmlFor?: string;
}

const styles = StyleSheet.create({
  '.form-floating': css`
    position: relative;
  `,
  '.form-floating > label': css`
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    max-width: 100%;
    height: 100%; // allow textareas
    padding: $form-floating-padding-y $form-floating-padding-x;
    overflow: hidden;
    pointer-events: none;
    border: $input-border-width solid transparent; // Required for aligning label's text with the input as it affects inner box model
    // @include transition($form-floating-transition);
  `,
  '.form-floating > label --text': css`
    color: ${(t: ThemeVariables) =>
      rgba(t['body-color'], t['form-floating-label-opacity'])};
    text-align: left; // start
  `,
  '.form-floating > .form-control:not(:placeholder-shown) ~ label': css`
    transform: $form-floating-label-transform;
  `,
  // Background of the label, so that it is readable on top of long texts.
  '.form-floating > textarea:not(:placeholder-shown) ~ label::after': css`
    position: absolute;
    top: $form-floating-padding-y;
    right: $form-floating-padding-x * 0.5;
    left: $form-floating-padding-x * 0.5;
    height: $form-floating-label-height;
    background-color: $input-bg;
    border-radius: $input-border-radius;
  `,
  '.form-floating > textarea:disabled ~ label::after': css`
    background-color: $input-disabled-bg;
  `,
  '.form-floating > .form-control-plaintext ~ label': css`
    border-right-width: 0;
    border-left-width: 0;
  `,
  '.form-floating > :disabled ~ label --text': css`
    color: $form-floating-label-disabled-color;
  `,
});

const originStyle = { transformOrigin: 'top left' } as const;

function FloatingLabel(
  props: FloatingLabelProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, label, htmlFor, style, ...elementProps } = props;

  const [{ floating, multiline, disabled, plaintext }, setState] =
    useState<FloatingLabelState>({
      floating: false,
      multiline: false,
      disabled: false,
      plaintext: false,
    });

  const { classes: groupClasses } = useInputGroup('floating');

  const classes = getStyles(styles, ['.form-floating']);
  const labelClasses = getStyles(styles, [
    '.form-floating > label',
    floating &&
      '.form-floating > .form-control:not(:placeholder-shown) ~ label',
    plaintext && '.form-floating > .form-control-plaintext ~ label',
  ]);
  const labelTextClasses = getStyles(styles, [
    '.form-floating > label --text',
    disabled && '.form-floating > :disabled ~ label --text',
  ]);
  const backgroundClasses = getStyles(styles, [
    '.form-floating > textarea:not(:placeholder-shown) ~ label::after',
    disabled && '.form-floating > textarea:disabled ~ label::after',
  ]);

  // The input is labelled by its id on web if possible.
  const contextValue = useMemo(
    () => ({ label: htmlFor ? undefined : label, setState }),
    [label, htmlFor],
  );

  return (
    <View {...elementProps} ref={ref} style={[classes, groupClasses, style]}>
      <FloatingLabelContext.Provider value={contextValue}>
        {children}
      </FloatingLabelContext.Provider>
      <Label
        htmlFor={htmlFor}
        style={[labelClasses, originStyle]}
        textStyle={labelTextClasses}
      >
        {multiline && floating && <View style={backgroundClasses} />}
        <Text numberOfLines={1}>{label}</Text>
      </Label>
    </View>
  );
}

export default FloatingLabel;
