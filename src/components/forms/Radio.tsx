import React from 'react';
import type { PressableRef } from '../Pressable';
import useForcedContext from '../../hooks/useForcedContext';
import FormCheckInput, { FormCheckInputProps } from './FormCheckInput';
import RadioGroup from './RadioGroup';
import RadioContext from './RadioContext';

export interface RadioProps extends Omit<
  FormCheckInputProps,
  'value' | 'type'
> {
  value: boolean | number | string | object | null;
}

function Radio(props: RadioProps & React.RefAttributes<PressableRef>) {
  const { ref, value, disabled, ...elementProps } = props;

  const group = useForcedContext(RadioContext);

  return (
    <FormCheckInput
      {...elementProps}
      ref={ref}
      type="radio"
      value={value === group.selectedValue}
      onValueChange={() => {
        group.onValueChange(value);
      }}
      disabled={group.disabled || disabled}
    />
  );
}

export default Object.assign(Radio, {
  Context: RadioContext,
  Group: RadioGroup,
});
