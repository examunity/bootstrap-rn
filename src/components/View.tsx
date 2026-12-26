import React, { useContext, useMemo } from 'react';
import { View as BaseView, ViewProps as BaseViewProps } from 'react-native';
import TextStyleContext from '../style/TextStyleContext';
import getViewTextContext from '../style/getViewTextContext';
import useMedia from '../hooks/useMedia';
import useStyle from '../hooks/useStyle';
import type {
  ExtendedTextStyle,
  StyleName,
  StyleProp,
  ExtendedViewStyle,
} from '../types';

export type ViewRef = BaseView;

export interface ViewProps extends Omit<BaseViewProps, 'style'> {
  style?: StyleProp<ExtendedViewStyle>;
  textStyle?: StyleProp<ExtendedTextStyle>;
  styleName?: StyleName;
}

export const createView = (Component: React.ElementType) =>
  function View(props: ViewProps & React.RefAttributes<ViewRef>) {
    const { ref, children, style, textStyle, styleName, ...elementProps } =
      props;

    const media = useMedia();
    const context = useContext(TextStyleContext);
    const inherited = getViewTextContext(context);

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
      <Component {...elementProps} ref={ref} style={resolveStyle({ media })}>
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

const View = createView(BaseView);

export default View;
