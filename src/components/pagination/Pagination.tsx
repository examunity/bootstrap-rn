import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import useList from '../../hooks/useList';
import View, { ViewProps, ViewRef } from '../View';
import PaginationItem from './PaginationItem';

export interface PaginationProps extends ViewProps {}

const styles = StyleSheet.create({
  '.pagination': css`
    flex-direction: row;
    margin-bottom: $spacer; // default margin of lists
  `,
});

function Pagination(props: PaginationProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, ...elementProps } = props;

  const list = useList(children);

  const classes = getStyles(styles, ['.pagination']);

  const role = Platform.OS === 'web' ? 'list' : undefined;

  return (
    <View {...elementProps} ref={ref} role={role} style={[classes, style]}>
      {list}
    </View>
  );
}

export default Object.assign(Pagination, {
  Item: PaginationItem,
});
