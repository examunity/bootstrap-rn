import React, { useMemo } from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import useList from '../../hooks/useList';
import ListItem from './ListItem';
import ListVariantContext, { ListVariant } from './ListVariantContext';

export interface ListProps extends ViewProps {
  variant?: ListVariant;
  // Uses numbers instead of bullets.
  ordered?: boolean;
}

const styles = StyleSheet.create({
  // ul and ol of the reboot styles
  list: css`
    margin-bottom: 1rem;
    padding-left: 2rem;
  `,
  '.list-unstyled': css`
    padding-left: 0;
    // list-style: none;
  `,
  '.list-inline': css`
    flex-direction: row; // added for bootstrap-rn
    flex-wrap: wrap; // added for bootstrap-rn
    padding-left: 0;
    // list-style: none;
  `,
});

function List(props: ListProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    variant,
    ordered = false,
    style,
    ...elementProps
  } = props;

  const list = useList(children);

  const classes = getStyles(styles, ['list', variant && `.list-${variant}`]);

  const contextValue = useMemo(
    () => ({ variant, ordered }),
    [variant, ordered],
  );

  // Accessiblity role list is only supported on web.
  const role = Platform.OS === 'web' ? 'list' : undefined;

  return (
    <View {...elementProps} ref={ref} role={role} style={[classes, style]}>
      <ListVariantContext.Provider value={contextValue}>
        {list}
      </ListVariantContext.Provider>
    </View>
  );
}

export default Object.assign(List, {
  Item: ListItem,
});
