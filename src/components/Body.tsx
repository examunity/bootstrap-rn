import React, { useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import StyleSheet from '../style/StyleSheet';
import css from '../style/css';
import { getStyles } from '../utils';
import TextStyleContext from '../style/TextStyleContext';
import useStyle from '../hooks/useStyle';
import View, { ViewProps, ViewRef } from './View';

export interface BodyProps extends ViewProps {}

const styles = StyleSheet.create({
  body: css`
    background-color: $body-bg;
    flex-grow: 1; // added for bootstrap-rn
    flex-shrink: 1; // added for bootstrap-rn
  `,
  'body --text': css`
    color: $body-color;
    text-align: $body-text-align;
  `,
});

function Body(props: BodyProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, textStyle, styleName, ...elementProps } = props;

  const classes = getStyles(styles, ['body']);
  const textClasses = getStyles(styles, ['body --text']);

  const insets = useSafeAreaInsets();

  const resolveStyle = useStyle(
    [
      classes,
      {
        marginTop: insets.top,
        marginBottom: insets.bottom,
        marginRight: insets.right,
        marginLeft: insets.left,
      },
      style,
    ],
    styleName,
  );
  const resolveTextStyle = useStyle([textClasses, textStyle]);

  const contextValue = useMemo(
    () => ({
      style: resolveTextStyle(),
    }),
    [resolveTextStyle],
  );

  return (
    <View {...elementProps} ref={ref} style={resolveStyle()}>
      <TextStyleContext.Provider value={contextValue}>
        {children}
      </TextStyleContext.Provider>
    </View>
  );
}

export default Body;
