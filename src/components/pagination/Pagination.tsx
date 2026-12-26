import React, { useMemo } from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import useList from '../../hooks/useList';
import View, { ViewProps, ViewRef } from '../View';
import PaginationContext from './PaginationContext';
import PaginationItem from './PaginationItem';

export interface PaginationProps extends ViewProps {
  size?: 'sm' | 'lg';
}

const styles = StyleSheet.create({
  '.pagination': css`
    flex-direction: row;
    margin-bottom: $spacer; // default margin of lists
  `,
});

function Pagination(props: PaginationProps & React.RefAttributes<ViewRef>) {
  const { ref, children, size, style, ...elementProps } = props;

  const list = useList(children);

  const classes = getStyles(styles, ['.pagination']);

  const role = Platform.OS === 'web' ? 'list' : undefined;

  const contextValue = useMemo(() => ({ size }), [size]);

  return (
    <View {...elementProps} ref={ref} role={role} style={[classes, style]}>
      <PaginationContext.Provider value={contextValue}>
        {list}
      </PaginationContext.Provider>
    </View>
  );
}

export default Object.assign(Pagination, {
  Context: PaginationContext,
  Item: PaginationItem,
});
