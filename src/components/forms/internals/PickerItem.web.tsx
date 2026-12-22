import React from 'react';
import {
  // @ts-expect-error import is available
  unstable_createElement as createElement,
} from 'react-native';
import useForcedContext from '../../../hooks/useForcedContext';
import PickerWebContext from './PickerWebContext';
import type { ViewProps, ViewRef } from '../../View';

export interface PickerItemProps extends ViewProps {
  label: string;
  value: string;
  disabled?: boolean;
}

function PickerItem(props: PickerItemProps & React.RefAttributes<ViewRef>) {
  const { ref, label, value, disabled = false } = props;

  const { optionStyle } = useForcedContext(PickerWebContext);

  // Render option directly instead of using Picker.Item, which only supports
  // a color value, but the option style might be a css class.
  return createElement('option', {
    ref,
    children: label,
    value,
    disabled,
    style: optionStyle,
  });
}

export default PickerItem;
