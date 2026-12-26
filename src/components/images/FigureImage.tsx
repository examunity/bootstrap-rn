import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Image, { ImageProps, ImageRef } from '../Image';
import { getStyles } from '../../utils';

export interface FigureImageProps extends ImageProps {}

const styles = StyleSheet.create({
  '.figure-img': css`
    margin-bottom: $spacer * 0.5;
    // line-height: 1;
  `,
});

function FigureImage(props: FigureImageProps & React.RefAttributes<ImageRef>) {
  const { ref, style, ...elementProps } = props;

  const classes = getStyles(styles, ['.figure-img']);

  return <Image {...elementProps} ref={ref} style={[classes, style]} />;
}

export default FigureImage;
