import React, { useContext, useMemo } from 'react';
import {
  Platform,
  Text as BaseText,
  TextProps as BaseTextProps,
} from 'react-native';
import type { StyleProp as BaseStyleProp, TextStyle } from 'react-native';
import StyleSheet from '../style/StyleSheet';
import css from '../style/css';
import useMedia from '../hooks/useMedia';
import TextStyleContext from '../style/TextStyleContext';
import { getInheritedTextStyle } from '../style/getViewTextContext';
import { getStyles } from '../utils';
import { THEME_COLORS } from '../theme/proxies';
import useStyle from '../hooks/useStyle';
import type { ExtendedTextStyle, StyleProp, StyleName } from '../types';

export type TextRef = BaseText;

type ThemeColors =
  | keyof typeof THEME_COLORS
  | 'body'
  | 'muted'
  | 'white'
  | 'black-50'
  | 'white-50';

export interface TextProps extends Omit<BaseTextProps, 'style'> {
  color?: ThemeColors;
  small?: boolean;
  mark?: boolean;
  bold?: boolean;
  italic?: boolean;
  initialism?: boolean;
  style?: StyleProp<ExtendedTextStyle>;
  styleName?: StyleName;
}

const styles = StyleSheet.create({
  text: css`
    font-family: $font-family-base;
    font-size: $font-size-base;
    font-weight: $font-weight-base;
    line-height: $font-size-base * $line-height-base;
  `,
  strong: css`
    font-weight: $font-weight-bolder;
  `,
  italic: css`
    font-style: italic;
  `,
  small: css`
    font-size: $small-font-size;
    line-height: $small-font-size * $line-height-base;
  `,
  mark: css`
    padding: $mark-padding;
    background-color: $mark-bg;
  `,
  '.initialism': css`
    font-size: $initialism-font-size;
    line-height: $initialism-font-size * $line-height-base; // added for bootstrap-rn
    text-transform: uppercase;
  `,
});

const getStyleName = (styleName?: StyleName, color?: ThemeColors) => {
  if (!color) {
    return styleName;
  }
  return styleName ? `text-${color} ${styleName}` : `text-${color}`;
};

function Text(props: TextProps & React.RefAttributes<TextRef>) {
  const {
    ref,
    color, // will be deprecated soon
    bold = false,
    italic = false,
    initialism = false,
    mark = false,
    small = false,
    style,
    styleName,
    ...elementProps
  } = props;

  const media = useMedia();
  const context = useContext(TextStyleContext);

  const classes = getStyles(styles, [
    bold && 'strong',
    italic && 'italic',
    small && 'small',
    mark && 'mark',
    initialism && '.initialism',
  ]);

  const resolveStyle = useStyle(
    [
      (!context || !context.hasTextAncestor) && styles.text,
      context && context.style,
      classes,
      style,
    ],
    getStyleName(styleName, color),
  );

  const resolvedStyle = resolveStyle({ media });

  // Nested texts inherit the style natively, but the texts of views inside the
  // text don't. So on native the views pass it on to their texts (see
  // getViewTextContext), incl. the styles inherited from text ancestors, but
  // only the properties that css inherits on web. Not needed on web (css).
  const ancestorStyle =
    Platform.OS === 'web'
      ? undefined
      : getInheritedTextStyle([
          context?.hasTextAncestor ? context.ancestorStyle : null,
          resolvedStyle as BaseStyleProp<TextStyle>,
        ]);

  const contextValue = useMemo(
    () => ({
      style: null,
      hasTextAncestor: true,
      ancestorStyle,
    }),
    [ancestorStyle],
  );

  const element = (
    <BaseText {...elementProps} ref={ref} style={resolvedStyle} />
  );

  if (
    Platform.OS === 'web' &&
    context &&
    context.hasTextAncestor &&
    !context.style
  ) {
    return element;
  }

  return (
    <TextStyleContext.Provider value={contextValue}>
      {element}
    </TextStyleContext.Provider>
  );
}

export default Text;
