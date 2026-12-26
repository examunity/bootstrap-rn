import React from 'react';
import {
  Image as BaseImage,
  ImageProps as BaseImageProps,
  View as BaseView,
  StyleProp as BaseStyleProp,
  ViewStyle,
} from 'react-native';
import StyleSheet from '../style/StyleSheet';
import css from '../style/css';
import { getStyles } from '../utils';
import useMedia from '../hooks/useMedia';
import useStyle from '../hooks/useStyle';
import type { ExtendedImageStyle, StyleProp, StyleName } from '../types';

export type ImageRef = BaseImage;

export interface ImageProps extends Omit<BaseImageProps, 'style'> {
  style?: StyleProp<ExtendedImageStyle>;
  styleName?: StyleName;
  // Limits the width to the parent. Use it with an aspect ratio, as React Native
  // doesn't scale the height automatically.
  fluid?: boolean;
  // Adds a border with a padding. The styles are used for the outer element.
  thumbnail?: boolean;
}

const styles = StyleSheet.create({
  '.img-fluid': css`
    max-width: 100%;
    // height: auto;
  `,
  '.img-thumbnail': css`
    padding: $thumbnail-padding;
    background-color: $thumbnail-bg;
    border: $thumbnail-border-width solid $thumbnail-border-color;
    border-radius: $thumbnail-border-radius;
    // @include box-shadow($thumbnail-box-shadow);
    max-width: 100%;
    // height: auto;
  `,
});

// The size of the image itself is ignored.
const innerStyle = { flex: 1, width: '100%', height: undefined } as const;

function Image(props: ImageProps & React.RefAttributes<ImageRef>) {
  const {
    ref,
    fluid = false,
    thumbnail = false,
    style,
    styleName,
    ...elementProps
  } = props;

  const classes = getStyles(styles, [
    fluid && '.img-fluid',
    thumbnail && '.img-thumbnail',
  ]);

  const media = useMedia();
  const resolveStyle = useStyle([classes, style], styleName);

  // The image would cover its own padding.
  if (thumbnail) {
    return (
      <BaseView style={resolveStyle({ media }) as BaseStyleProp<ViewStyle>}>
        <BaseImage {...elementProps} ref={ref} style={innerStyle} />
      </BaseView>
    );
  }

  return (
    <BaseImage
      {...elementProps}
      ref={ref}
      style={resolveStyle({ media }) as BaseImageProps['style']}
    />
  );
}

export default Image;
