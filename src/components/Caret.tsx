import React from 'react';
import { I18nManager } from 'react-native';
import View, { ViewProps, ViewRef } from './View';
import StyleSheet from '../style/StyleSheet';
import { getStyles } from '../utils';
import css from '../style/css';
import useCurrentColor from '../hooks/useCurrentColor';

type CaretDirectionTypes = 'up' | 'down' | 'start' | 'end';

export interface CaretProps extends ViewProps {
  color?: string;
  direction?: CaretDirectionTypes;
}

const getBorderColorStyle = (color: string, direction: CaretDirectionTypes) => {
  switch (direction) {
    case 'down':
      return { borderTopColor: color };
    case 'up':
      return { borderBottomColor: color };
    case 'end':
      return I18nManager.isRTL
        ? { borderRightColor: color }
        : { borderLeftColor: color };
    case 'start':
      return I18nManager.isRTL
        ? { borderLeftColor: color }
        : { borderRightColor: color };
    default:
      throw new Error('Unknown direction.');
  }
};

const styles = StyleSheet.create({
  caret: css`
    margin-left: $caret-spacing;
    align-self: center;
  `,
  'caret-down': css`
    border-top-width: $caret-width;
    border-right-width: $caret-width;
    border-right-color: transparent;
    border-bottom-width: 0;
    border-left-width: $caret-width;
    border-left-color: transparent;
  `,
  'caret-up': css`
    border-top-width: 0;
    border-right-width: $caret-width;
    border-right-color: transparent;
    border-bottom-width: $caret-width;
    border-left-width: $caret-width;
    border-left-color: transparent;
  `,
  'caret-end': css`
    border-top-width: $caret-width;
    border-top-color: transparent;
    border-right-width: 0;
    border-bottom-width: $caret-width;
    border-bottom-color: transparent;
    border-left-width: $caret-width;
  `,
  'caret-start': css`
    margin-left: 0;
    margin-right: $caret-spacing;
    border-top-width: $caret-width;
    border-top-color: transparent;
    border-right-width: $caret-width;
    border-bottom-width: $caret-width;
    border-bottom-color: transparent;
  `,
});

function Caret(props: CaretProps & React.RefAttributes<ViewRef>) {
  const { ref, color, direction = 'down', style, ...elementProps } = props;

  const classes = getStyles(styles, ['caret', `caret-${direction}`]);
  const contextColor = useCurrentColor();

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[
        classes,
        !color && contextColor.style,
        getBorderColorStyle(color || contextColor.color, direction),
        style,
      ]}
    />
  );
}

export default Caret;
