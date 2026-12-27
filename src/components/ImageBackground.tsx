import React from 'react';
import {
  ImageBackground as BaseImageBackground,
  ImageBackgroundProps as BaseImageBackgroundProps,
} from 'react-native';
import useStyle from '../hooks/useStyle';
import type {
  ExtendedViewStyle,
  ExtendedImageStyle,
  StyleProp,
  StyleName,
} from '../types';

export type ImageBackgroundRef = BaseImageBackground;

export interface ImageBackgroundProps extends Omit<
  BaseImageBackgroundProps,
  'style' | 'imageStyle'
> {
  style?: StyleProp<ExtendedViewStyle>;
  imageStyle?: StyleProp<ExtendedImageStyle>;
  styleName?: StyleName;
}

function ImageBackground(
  props: ImageBackgroundProps & React.RefAttributes<ImageBackgroundRef>,
) {
  const { ref, style, imageStyle, styleName, ...elementProps } = props;

  const resolveStyle = useStyle(style, styleName);
  const resolveImageStyle = useStyle(imageStyle);

  return (
    <BaseImageBackground
      {...elementProps}
      ref={ref}
      style={resolveStyle()}
      imageStyle={resolveImageStyle() as BaseImageBackgroundProps['imageStyle']}
    />
  );
}

export default ImageBackground;
