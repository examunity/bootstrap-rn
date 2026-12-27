import React, { useContext, useMemo } from 'react';
import {
  ScrollView as BaseScrollView,
  ScrollViewProps as BaseScrollViewProps,
} from 'react-native';
import TextStyleContext from '../style/TextStyleContext';
import getViewTextContext from '../style/getViewTextContext';
import useMedia from '../hooks/useMedia';
import useStyle from '../hooks/useStyle';
import type {
  StyleName,
  StyleProp,
  ExtendedTextStyle,
  ExtendedViewStyle,
} from '../types';

export type ScrollViewRef = BaseScrollView;

export interface ScrollViewProps extends Omit<
  BaseScrollViewProps,
  'style' | 'contentContainerStyle'
> {
  style?: StyleProp<ExtendedViewStyle>;
  contentContainerStyle?: StyleProp<ExtendedViewStyle>;
  textStyle?: StyleProp<ExtendedTextStyle>;
  styleName?: StyleName;
}

export const createScrollView = (Component: React.ElementType) =>
  function ScrollView(
    props: ScrollViewProps & React.RefAttributes<ScrollViewRef>,
  ) {
    const {
      ref,
      children,
      contentContainerStyle,
      style,
      textStyle,
      styleName,
      ...elementProps
    } = props;

    const media = useMedia();
    const context = useContext(TextStyleContext);
    const inherited = getViewTextContext(context);

    const resolveContentContainerStyle = useStyle(contentContainerStyle);
    const resolveStyle = useStyle(style, styleName);
    const resolveTextStyle = useStyle([inherited.style, textStyle]);

    const hasTextStyle = inherited.required || textStyle;

    const contextValue = useMemo(
      () => ({
        style: resolveTextStyle({ media }),
        hasTextAncestor: inherited.hasTextAncestor,
      }),
      [resolveTextStyle, media, inherited.hasTextAncestor],
    );

    return (
      <Component
        {...elementProps}
        ref={ref}
        contentContainerStyle={resolveContentContainerStyle({ media })}
        style={resolveStyle({ media })}
      >
        {hasTextStyle ? (
          <TextStyleContext.Provider value={contextValue}>
            {children}
          </TextStyleContext.Provider>
        ) : (
          children
        )}
      </Component>
    );
  };

const ScrollView = createScrollView(BaseScrollView);

export default ScrollView;
