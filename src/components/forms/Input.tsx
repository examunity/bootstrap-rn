import React, { useState } from 'react';
import type { BlurEvent, FocusEvent } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import TextInput, { TextInputProps, TextInputRef } from '../TextInput';
import { getStyles, each } from '../../utils';
import useModifier from '../../hooks/useModifier';
import { FORM_VALIDATION_STATES } from '../../theme/proxies';
import useFloatingLabel from './useFloatingLabel';
import useInputGroup from './useInputGroup';
import type {
  FormValidationState,
  ThemeVariables,
  UseFormFieldProps,
} from '../../types';

export interface InputProps extends UseFormFieldProps, TextInputProps {
  size?: 'sm' | 'lg';
  placeholderTextColor?: string;
  multiline?: boolean;
  disabled?: boolean;
  valid?: boolean;
  invalid?: boolean;
  readOnly?: boolean;
  selectTextOnFocus?: boolean;
  // Shows a read only value as plain text.
  plaintext?: boolean;
}

// Known issues:
//
// line-height (iOS)
// If a line height is defined on iOS the text will be displayed on the bottom
// of the line. As a workaround the line height is only defined for multi line
// inputs.
//
// multi line height (iOS)
// A multi line input on iOS has only the height of a single line input. As a
// workaround we added a height of $input-height-sm + 8rem for multi line
// inputs on iOS.
//
// single line height (Android)
// If no height is defined, Android sets a text line height of 28px auto-
// matically, which leads to a larger height than min height for the default
// and sm size. As a workaround we set a height for single line inputs.
const styles = StyleSheet.create({
  '.form-control': css`
    // display: block;
    width: 100%;
    min-height: $input-height; // added for bootstrap-rn
    padding: $input-padding-y $input-padding-x;
    font-family: $input-font-family;
    font-size: $input-font-size;
    font-weight: $input-font-weight;
    @include platform(web) {
      line-height: $input-font-size * $input-line-height;
    }
    color: $input-color;
    background-color: $input-bg;
    // background-clip: padding-box;
    border: $input-border-width solid $input-border-color;
    @include platform(web) {
      appearance: none; // Fix appearance for date inputs in Safari
    }

    // Note: This has no effect on <select>s in some browsers, due to the limited stylability of "<select>"s in CSS.
    border-radius: $input-border-radius;

    // @include box-shadow($input-box-shadow);
    // @include transition($input-transition);

    // Customize the ":focus" state to imitate native WebKit styles.
    &:focus {
      color: $input-focus-color;
      background-color: $input-focus-bg;
      border-color: $input-focus-border-color;
      @include platform(web) {
        outline-style: none; // outline: 0;
        // @if $enable-shadows {
        //   @include box-shadow($input-box-shadow, $input-focus-box-shadow);
        // } @else {
        //   // Avoid using mixin so we can pass custom focus shadow properly
        box-shadow: $input-focus-box-shadow;
        // }
      }
    }
  `,
  '.form-control.disabled': css`
    color: $input-disabled-color;
    background-color: $input-disabled-bg;
    border-color: $input-disabled-border-color;
    // iOS fix for unreadable disabled content; see https://github.com/twbs/bootstrap/issues/11655.
    opacity: 1;
  `,
  '.form-control-sm': css`
    min-height: $input-height-sm;
    padding: $input-padding-y-sm $input-padding-x-sm;
    font-size: $input-font-size-sm;
    @include platform(web) {
      line-height: $input-font-size-sm * $line-height-base; // added for bootstrap-rn
    }
    border-radius: $input-border-radius-sm;
  `,
  '.form-control-lg': css`
    min-height: $input-height-lg;
    padding: $input-padding-y-lg $input-padding-x-lg;
    font-size: $input-font-size-lg;
    @include platform(web) {
      line-height: $input-font-size-lg * $line-height-base; // added for bootstrap-rn
    }
    border-radius: $input-border-radius-lg;
  `,
  '.form-control:not(textarea)': css`
    @include platform(android) {
      height: $input-height; // added for bootstrap-rn
    }
  `,
  '.form-control-sm:not(textarea)': css`
    @include platform(android) {
      height: $input-height-sm; // added for bootstrap-rn
    }
  `,
  '.form-control-lg:not(textarea)': css`
    @include platform(android) {
      height: $input-height-lg; // added for bootstrap-rn
    }
  `,
  'textarea.form-control': css`
    vertical-align: top; // added for bootstrap-rn
    min-height: $input-height;

    @include platform(ios) {
      min-height: $input-height-sm + 8rem; // added for bootstrap-rn
    }
    @include platform(native) {
      line-height: $input-font-size * $input-line-height; // added for bootstrap-rn
    }
  `,
  'textarea.form-control-sm': css`
    min-height: $input-height-sm;

    @include platform(ios) {
      // TODO: Adjust ios height to sm size
      min-height: $input-height-sm + 8rem; // added for bootstrap-rn
    }
    @include platform(native) {
      line-height: $input-font-size-sm * $line-height-base; // added for bootstrap-rn
    }
  `,
  'textarea.form-control-lg': css`
    min-height: $input-height-lg;

    @include platform(ios) {
      // TODO: Adjust ios height to lg size
      min-height: $input-height-sm + 8rem; // added for bootstrap-rn
    }
    @include platform(native) {
      line-height: $input-font-size-lg * $line-height-base; // added for bootstrap-rn
    }
  `,
  '.form-control-plaintext': css`
    // display: block;
    width: 100%;
    min-height: $input-height; // added for bootstrap-rn
    padding: $input-padding-y 0;
    margin-bottom: 0; // match inputs if this class comes on inputs with default margins
    font-family: $input-font-family; // added for bootstrap-rn
    font-size: $input-font-size; // added for bootstrap-rn
    font-weight: $input-font-weight; // added for bootstrap-rn
    @include platform(web) {
      line-height: $input-font-size * $input-line-height;
    }
    color: $input-plaintext-color;
    background-color: transparent;
    border: 0 solid transparent;
    border-top-width: $input-border-width;
    border-bottom-width: $input-border-width;

    &:focus {
      @include platform(web) {
        outline-style: none; // outline: 0;
      }
    }
  `,
  '.form-control-plaintext.form-control-sm': css`
    padding-right: 0;
    padding-left: 0;
  `,
  '.form-control-plaintext.form-control-lg': css`
    padding-right: 0;
    padding-left: 0;
  `,
  '.form-floating > .form-control': css`
    height: $form-floating-height;
    min-height: $form-floating-height;
    padding: $form-floating-padding-y $form-floating-padding-x;
    @include platform(web) {
      line-height: $input-font-size * $form-floating-line-height;
    }
  `,
  '.form-floating > textarea.form-control': css`
    line-height: $input-font-size * $form-floating-line-height; // added for bootstrap-rn
  `,
  '.form-floating > .form-control:not(:placeholder-shown)': css`
    padding-top: $form-floating-input-padding-t;
    padding-bottom: $form-floating-input-padding-b;
  `,
  ...each(FORM_VALIDATION_STATES, (state, data: FormValidationState) => ({
    [`.form-control:${state}`]: css`
      border-color: ${(t: ThemeVariables) => data(t).color};

      &:focus {
        border-color: ${(t: ThemeVariables) => data(t).color};
        @include platform(web) {
          box-shadow: 0 0 $input-btn-focus-blur $input-focus-width
            rgba(
              ${(t: ThemeVariables) => data(t).color},
              $input-btn-focus-color-opacity
            );
        }
      }
    `,
  })),
});

function Input(props: InputProps & React.RefAttributes<TextInputRef>) {
  const modifierProps = useModifier('useFormField', props);

  const {
    ref,
    size: inputSize,
    onFocus,
    onBlur,
    onChangeText,
    placeholderTextColor = StyleSheet.value('input-placeholder-color'),
    multiline = false,
    disabled = false,
    valid = false,
    invalid = false,
    plaintext = false,
    readOnly = plaintext,
    selectTextOnFocus = false,
    style,
    ...elementProps
  } = modifierProps;

  const { value, defaultValue, autoFocus = false } = elementProps;

  const [focused, setFocused] = useState(autoFocus);
  const [text, setText] = useState(defaultValue ?? '');

  const floating = plaintext || focused || (value ?? text) !== '';

  const floatingLabel = useFloatingLabel({
    floating,
    multiline,
    disabled,
    plaintext,
  });

  const { size: groupSize, classes: groupClasses } = useInputGroup('input');
  const size = inputSize ?? groupSize;

  const classes = getStyles(styles, [
    plaintext ? '.form-control-plaintext' : '.form-control',
    disabled && '.form-control.disabled',
    size === 'sm' && '.form-control-sm',
    size === 'lg' && '.form-control-lg',
    !multiline && '.form-control:not(textarea)',
    !multiline && size === 'sm' && '.form-control-sm:not(textarea)',
    !multiline && size === 'lg' && '.form-control-lg:not(textarea)',
    multiline && 'textarea.form-control',
    multiline && size === 'sm' && 'textarea.form-control-sm',
    multiline && size === 'lg' && 'textarea.form-control-lg',
    plaintext && size && `.form-control-plaintext.form-control-${size}`,
    floatingLabel && '.form-floating > .form-control',
    floatingLabel && multiline && '.form-floating > textarea.form-control',
    floatingLabel &&
      floating &&
      '.form-floating > .form-control:not(:placeholder-shown)',
    valid && '.form-control:valid',
    invalid && '.form-control:invalid',
  ]);

  return (
    <TextInput
      aria-label={floatingLabel?.label}
      {...elementProps}
      ref={ref}
      onFocus={(event: FocusEvent) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event: BlurEvent) => {
        setFocused(false);
        onBlur?.(event);
      }}
      onChangeText={(nextText: string) => {
        setText(nextText);
        onChangeText?.(nextText);
      }}
      // The floating label is shown instead of the placeholder.
      placeholderTextColor={
        floatingLabel ? 'transparent' : placeholderTextColor
      }
      multiline={multiline}
      disabled={disabled}
      readOnly={disabled ? true : readOnly}
      selectTextOnFocus={disabled ? false : selectTextOnFocus}
      style={[classes, groupClasses, style]}
    />
  );
}

export default Input;
