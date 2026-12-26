import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';

export interface StackProps extends ViewProps {
  direction?: 'vertical' | 'horizontal';
}

const styles = StyleSheet.create({
  '.hstack': css`
    display: flex;
    flex-direction: row;
    align-items: center;
    align-self: stretch;
  `,
  '.vstack': css`
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    align-self: stretch;
  `,
});

// Use the gap utilities for the space between the children, e.g. "gap-3".
function Stack(props: StackProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    direction = 'vertical',
    style,
    ...elementProps
  } = props;

  const classes = getStyles(styles, [
    direction === 'horizontal' ? '.hstack' : '.vstack',
  ]);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      {children}
    </View>
  );
}

export default Stack;
