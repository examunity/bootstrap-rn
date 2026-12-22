import React, { useContext } from 'react';
import { I18nManager } from 'react-native';
import View, { ViewProps, ViewRef } from './View';
import StyleSheet from '../style/StyleSheet';
import { getStyles } from '../utils';
import css from '../style/css';
import getColorStyle from '../style/getColorStyle';
import TextStyleContext, {
  TextStyleContextType,
} from '../style/TextStyleContext';

type CaretDirectionTypes = 'up' | 'down' | 'start' | 'end';

export interface CaretProps extends ViewProps {
  color?: string;
  direction?: CaretDirectionTypes;
}

// On web the text color might be a css class. In that case the class is
// applied to the caret and its border uses currentcolor.
const getColor = (context: TextStyleContextType | null) => {
  if (context && context.style) {
    const result = getColorStyle(context.style);

    if (result.color) {
      return result as { color: string; style?: object };
    }
  }

  return { color: StyleSheet.value('body-color') as string };
};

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

  const context = useContext(TextStyleContext);

  const classes = getStyles(styles, ['caret', `caret-${direction}`]);
  const contextColor = getColor(context);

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
