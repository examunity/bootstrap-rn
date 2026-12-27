import React, { useState } from 'react';
import { NativeSyntheticEvent, TargetedEvent } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import useMedia from '../../hooks/useMedia';
import { getStyles, each } from '../../utils';
import { FORM_VALIDATION_STATES } from '../../theme/proxies';
import { escapeSvg } from '../../theme/functions';
import useStyle from '../../hooks/useStyle';
import useModifier from '../../hooks/useModifier';
import BasePicker from './internals/Picker';
import useFloatingLabel from './useFloatingLabel';
import useInputGroup from './useInputGroup';
import PickerItem, { PickerItemProps } from './PickerItem';
import type {
  FormValidationState,
  ThemeVariables,
  UseFormFieldProps,
} from '../../types';
import type { PressableProps, PressableRef } from '../Pressable';

export interface MenuComponentProps {
  children: React.ReactElement | React.ReactElement[];
  selectedValue?: string | null | undefined;
  onValueChange: (value: string) => void;
  onClose: () => void;
}

export interface PickerProps extends UseFormFieldProps, PressableProps {
  children:
    React.ReactElement<PickerItemProps> | React.ReactElement<PickerItemProps>[];
  selectedValue?: string | null | undefined;
  onValueChange?: (value: string) => void;
  onFocus?: (e: NativeSyntheticEvent<TargetedEvent>) => void;
  onBlur?: (e: NativeSyntheticEvent<TargetedEvent>) => void;
  placeholder?: string;
  placeholderTextColor?: string;
  size?: 'sm' | 'lg';
  disabled?: boolean;
  valid?: boolean;
  invalid?: boolean;
  autoFocus?: boolean;
  MenuComponent?: React.FC<MenuComponentProps>;
}

const styles = StyleSheet.create({
  select: css`
    opacity: 1;
  `,
  '.form-select': css`
    width: 100%;
    padding: $form-select-padding-y $form-select-indicator-padding
      $form-select-padding-y $form-select-padding-x;
    font-family: $form-select-font-family;
    font-size: $form-select-font-size;
    font-weight: $form-select-font-weight;
    line-height: $form-select-font-size * $form-select-line-height;
    color: $form-select-color;
    background-color: $form-select-bg;
    background-image: ${(t: ThemeVariables) =>
      escapeSvg(t['form-select-indicator'])};
    background-repeat: no-repeat;
    background-position: $form-select-bg-position;
    background-size: $form-select-bg-size;
    border: $form-select-border-width solid $form-select-border-color;
    border-radius: $form-select-border-radius;
    @include transition($form-select-transition);
    @include platform(web) {
      appearance: none;
    }

    &:focus {
      border-color: $form-select-focus-border-color;
      @include platform(web) {
        outline-style: none; // outline: 0;
        box-shadow: $form-select-focus-box-shadow;
      }
    }
  `,
  '.form-select.disabled': css`
    color: $form-select-disabled-color;
    background-color: $form-select-disabled-bg;
    border-color: $form-select-disabled-border-color;
  `,
  '.form-select-sm': css`
    padding-top: $form-select-padding-y-sm;
    padding-bottom: $form-select-padding-y-sm;
    padding-left: $form-select-padding-x-sm;
    font-size: $form-select-font-size-sm;
    line-height: $form-select-font-size-sm * $form-select-line-height; // added for bootstrap-rn
    border-radius: $form-select-border-radius-sm;
  `,
  '.form-select-lg': css`
    padding-top: $form-select-padding-y-lg;
    padding-bottom: $form-select-padding-y-lg;
    padding-left: $form-select-padding-x-lg;
    font-size: $form-select-font-size-lg;
    line-height: $form-select-font-size-lg * $form-select-line-height; // added for bootstrap-rn
    border-radius: $form-select-border-radius-lg;
  `,
  // Set padding-right to accommodate the dropdown indicator.
  '.input-group-(sm|lg) > .form-select': css`
    padding-right: $form-select-padding-x + $form-select-indicator-padding;
  `,
  '.form-floating > .form-select': css`
    height: $form-floating-height;
    min-height: $form-floating-height;
    padding-top: $form-floating-input-padding-t;
    padding-bottom: $form-floating-input-padding-b;
    padding-left: $form-floating-padding-x;
    line-height: $form-select-font-size * $form-floating-line-height;
  `,
  ...each(FORM_VALIDATION_STATES, (state, data: FormValidationState) => ({
    [`.form-select:${state}`]: css`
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

function Picker(props: PickerProps & React.RefAttributes<PressableRef>) {
  const modifierProps = useModifier('useFormField', props);

  const {
    ref,
    children,
    onFocus = () => {},
    onBlur = () => {},
    placeholderTextColor = StyleSheet.value('input-placeholder-color'),
    size: pickerSize,
    disabled = false,
    valid = false,
    invalid = false,
    autoFocus = false,
    style,
    styleName,
    ...elementProps
  } = modifierProps;

  const media = useMedia();
  const [focused, setFocused] = useState(autoFocus);

  const floatingLabel = useFloatingLabel({
    floating: true,
    multiline: false,
    disabled,
    plaintext: false,
  });

  const { size: groupSize, classes: groupClasses } = useInputGroup('input');
  const size = pickerSize ?? groupSize;

  const classes = getStyles(styles, [
    'select',
    '.form-select',
    disabled && '.form-select.disabled',
    size === 'sm' && '.form-select-sm',
    size === 'lg' && '.form-select-lg',
    groupSize && '.input-group-(sm|lg) > .form-select',
    floatingLabel && '.form-floating > .form-select',
    valid && '.form-select:valid',
    invalid && '.form-select:invalid',
  ]);

  const resolveStyle = useStyle([classes, groupClasses, style], styleName);

  return (
    <BasePicker
      aria-label={floatingLabel?.label}
      {...elementProps}
      ref={ref}
      placeholderTextColor={placeholderTextColor}
      onFocus={(event: NativeSyntheticEvent<TargetedEvent>) => {
        setFocused(true);
        onFocus(event);
      }}
      onBlur={(event: NativeSyntheticEvent<TargetedEvent>) => {
        setFocused(false);
        onBlur(event);
      }}
      disabled={disabled}
      autoFocus={autoFocus}
      style={resolveStyle({
        media,
        interaction: { focus: focused, focusVisible: focused },
      })}
    >
      {children}
    </BasePicker>
  );
}

export default Object.assign(Picker, {
  Item: PickerItem,
});
