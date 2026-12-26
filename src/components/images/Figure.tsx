import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import FigureCaption from './FigureCaption';
import FigureImage from './FigureImage';

export interface FigureProps extends ViewProps {}

const styles = StyleSheet.create({
  '.figure': css`
    // display: inline-block;
    margin-bottom: 1rem; // from the reboot styles
  `,
});

function Figure(props: FigureProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, ...elementProps } = props;

  const classes = getStyles(styles, ['.figure']);

  // Accessiblity role figure is only supported on web.
  const role = Platform.OS === 'web' ? 'figure' : undefined;

  return (
    <View {...elementProps} ref={ref} role={role} style={[classes, style]}>
      {children}
    </View>
  );
}

export default Object.assign(Figure, {
  Image: FigureImage,
  Caption: FigureCaption,
});
