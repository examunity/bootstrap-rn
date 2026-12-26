import React, { useMemo } from 'react';
import { Platform } from 'react-native';
import View, { ViewProps, ViewRef } from '../View';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import ButtonGroupContext from './ButtonGroupContext';
import useList from '../../hooks/useList';

export interface ButtonGroupProps extends ViewProps {
  size?: 'lg' | 'sm';
  vertical?: boolean;
}

const styles = StyleSheet.create({
  '.btn-group': css`
    flex-direction: row; // added for bootstrap-rn
    border-radius: $btn-border-radius;
  `,
  '.btn-group-vertical': css`
    flex-direction: column;
    // align-items: flex-start; // buttons have the full width
    justify-content: center;
  `,
});

function ButtonGroup(props: ButtonGroupProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    size,
    vertical = false,
    style,
    ...elementProps
  } = props;

  const list = useList(children);

  const classes = getStyles(styles, [
    vertical ? '.btn-group-vertical' : '.btn-group',
  ]);

  // Accessiblity role tabpanel is only supported on web.
  const role = Platform.OS === 'web' ? 'group' : undefined;

  const contextValue = useMemo(() => ({ size, vertical }), [size, vertical]);

  return (
    <View {...elementProps} ref={ref} role={role} style={[classes, style]}>
      <ButtonGroupContext.Provider value={contextValue}>
        {list}
      </ButtonGroupContext.Provider>
    </View>
  );
}

export default ButtonGroup;
