import React from 'react';
import {
  // @ts-expect-error import is available
  unstable_createElement as createElement,
  StyleSheet,
  View as BaseView,
} from 'react-native';
import type { ViewRef } from '../../View';
import type { RangeInputProps } from './RangeInput';

const styles = StyleSheet.create({
  // The browser handles the mouse, touch and keyboard, but the visible elements
  // are below of it.
  input: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    margin: 0,
    opacity: 0,
  },
});

function RangeInput(props: RangeInputProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    value,
    min,
    max,
    step,
    onChange,
    onActiveChange,
    onFocusChange,
    disabled,
    style,
    id,
    testID,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
  } = props;

  return (
    <BaseView ref={ref} testID={testID} style={style}>
      {children}
      {createElement('input', {
        type: 'range',
        id,
        'aria-label': ariaLabel,
        'aria-labelledby': ariaLabelledBy,
        value,
        min,
        max,
        step,
        disabled,
        onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
          onChange(Number(event.target.value)),
        onFocus: () => onFocusChange(true),
        onBlur: () => onFocusChange(false),
        onPointerDown: () => onActiveChange(true),
        onPointerUp: () => onActiveChange(false),
        onPointerCancel: () => onActiveChange(false),
        style: styles.input,
      })}
    </BaseView>
  );
}

export default RangeInput;
