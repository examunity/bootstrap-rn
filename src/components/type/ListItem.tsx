import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Text from '../Text';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import useForcedContext from '../../hooks/useForcedContext';
import ListContext from '../helpers/ListContext';
import ListVariantContext from './ListVariantContext';

export interface ListItemProps extends ViewProps {}

const styles = StyleSheet.create({
  '.list-inline-item:not(:last-child)': css`
    margin-right: $list-inline-padding;
  `,
  // Bullet or number, placed in the padding of the list.
  marker: css`
    position: absolute;
    top: 0;
    left: -2rem;
    width: 1.5rem;
    text-align: right;
  `,
});

function ListItem(props: ListItemProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, ...elementProps } = props;

  const { position, last } = useForcedContext(ListContext);
  const { variant, ordered } = useForcedContext(ListVariantContext);

  const classes = getStyles(styles, [
    variant === 'inline' && !last && '.list-inline-item:not(:last-child)',
  ]);

  // Accessiblity role listitem is only supported on web.
  const role = Platform.OS === 'web' ? 'listitem' : undefined;

  return (
    <View {...elementProps} ref={ref} role={role} style={[classes, style]}>
      {!variant && (
        <Text style={styles.marker}>{ordered ? `${position}.` : '\u2022'}</Text>
      )}
      {children}
    </View>
  );
}

export default ListItem;
