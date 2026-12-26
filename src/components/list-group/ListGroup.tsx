import React, { useMemo } from 'react';
import { Platform, Role } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles, each } from '../../utils';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import { infix } from '../../theme/breakpoints';
import useList from '../../hooks/useList';
import ListGroupContext, { ListGroupHorizontal } from './ListGroupContext';
import ListGroupItem from './ListGroupItem';
import ListGroupItemAction from './ListGroupItemAction';

export interface ListGroupProps extends ViewProps {
  flush?: boolean;
  numbered?: boolean;
  // Lays out the items horizontally, optionally from a breakpoint on.
  horizontal?: ListGroupHorizontal;
}

const styles = StyleSheet.create({
  '.list-group': css`
    display: flex;
    flex-direction: column;

    // No need to set list-style: none; since .list-group-item is block level
    padding-left: 0; // reset padding because ul and ol
    margin-bottom: 0;
    border-radius: $list-group-border-radius;
  `,
  '.list-group-flush': css`
    border-radius: 0;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`.list-group-horizontal${infix(breakpoint)}`]: css`
      @include media-breakpoint-up(${breakpoint}) {
        flex-direction: row;
      }
    `,
  })),
});

const getRole = (tabbable: boolean): Role | undefined => {
  if (tabbable) {
    return 'tablist';
  }

  if (Platform.OS === 'web') {
    return 'list';
  }

  return undefined;
};

function ListGroup(props: ListGroupProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    flush,
    numbered = false,
    horizontal = false,
    style,
    ...elementProps
  } = props;

  const list = useList(children);

  const classes = getStyles(styles, [
    '.list-group',
    horizontal &&
      `.list-group-horizontal${horizontal === true ? '' : infix(horizontal)}`,
    flush && '.list-group-flush',
  ]);

  // TODO: Implement TabContext
  const tabbable = false;

  const contextValue = useMemo(
    () => ({ flush, numbered, horizontal }),
    [flush, numbered, horizontal],
  );

  return (
    <View
      {...elementProps}
      ref={ref}
      role={getRole(tabbable)}
      style={[classes, style]}
    >
      <ListGroupContext.Provider value={contextValue}>
        {list}
      </ListGroupContext.Provider>
    </View>
  );
}

export default Object.assign(ListGroup, {
  Context: ListGroupContext,
  Item: ListGroupItem,
  ItemAction: ListGroupItemAction,
});
