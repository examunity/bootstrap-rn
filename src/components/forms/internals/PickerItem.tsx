import React from 'react';
import StyleSheet from '../../../style/StyleSheet';
import css from '../../../style/css';
import ListGroup from '../../list-group/ListGroup';
import Text from '../../Text';
import useForcedContext from '../../../hooks/useForcedContext';
import PickerNativeContext from './PickerNativeContext';
import { ViewProps, ViewRef } from '../../View';

export interface PickerItemProps extends ViewProps {
  label: string;
  value: string;
  disabled?: boolean;
}

const styles = StyleSheet.create({
  // Actions have the same color as disabled items by default.
  'item --text': css`
    color: $list-group-color;
  `,
});

function PickerItem(props: PickerItemProps & React.RefAttributes<ViewRef>) {
  const { ref, label, value, disabled = false } = props;

  const { selectedValue, handleValueChange } =
    useForcedContext(PickerNativeContext);

  const selected = value === selectedValue;

  return (
    <ListGroup.ItemAction
      ref={ref}
      onPress={() => {
        handleValueChange(value);
      }}
      active={selected}
      aria-selected={selected}
      disabled={disabled}
      textStyle={!disabled && styles['item --text']}
    >
      <Text>{label}</Text>
    </ListGroup.ItemAction>
  );
}

export default PickerItem;
