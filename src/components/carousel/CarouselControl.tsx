import React from 'react';
import { View as BaseView } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Pressable from '../Pressable';
import { getStyles } from '../../utils';
import { escapeSvg } from '../../theme/functions';
import useBackground from '../../hooks/useBackground';
import useMedia from '../../hooks/useMedia';
import useStyle from '../../hooks/useStyle';
import type { ThemeVariables } from '../../types';

type CarouselControlProps = {
  direction: 'prev' | 'next';
  label: string;
  onPress: () => void;
  disabled: boolean;
  testID?: string;
};

const styles = StyleSheet.create({
  '.carousel-control': css`
    position: absolute;
    top: 0;
    bottom: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: $carousel-control-width;
    padding: 0;
    background-color: transparent; // none;
    border-width: 0;
    opacity: $carousel-control-opacity;
    // @include transition($carousel-control-transition);

    // Hover/focus state
    &:hover {
      opacity: $carousel-control-hover-opacity;
    }

    &:focus {
      @include platform(web) {
        outline-style: none; // outline: 0;
      }
      opacity: $carousel-control-hover-opacity;
    }
  `,
  '.carousel-control-prev': css`
    left: 0;
  `,
  '.carousel-control-next': css`
    right: 0;
  `,
  '.carousel-control-icon': css`
    width: $carousel-control-icon-width;
    height: $carousel-control-icon-width;
    background-repeat: no-repeat;
    background-position: center; // 50%;
    background-size: $carousel-control-icon-width; // 100% 100%;
  `,
  '.carousel-control-prev-icon': css`
    background-image: ${(t: ThemeVariables) =>
      escapeSvg(t['carousel-control-prev-icon-bg'])};
  `,
  '.carousel-control-next-icon': css`
    background-image: ${(t: ThemeVariables) =>
      escapeSvg(t['carousel-control-next-icon-bg'])};
  `,
});

function CarouselControl(props: CarouselControlProps) {
  const { direction, label, onPress, disabled, testID } = props;

  const media = useMedia();

  const classes = getStyles(styles, [
    '.carousel-control',
    `.carousel-control-${direction}`,
  ]);
  const iconClasses = getStyles(styles, [
    '.carousel-control-icon',
    `.carousel-control-${direction}-icon`,
  ]);

  const resolveStyle = useStyle(iconClasses);
  const background = useBackground(resolveStyle({ media }));

  return (
    <Pressable
      aria-label={label}
      role="button"
      onPress={onPress}
      disabled={disabled}
      style={classes}
      testID={testID}
    >
      <BaseView style={background.style}>{background.element}</BaseView>
    </Pressable>
  );
}

export default CarouselControl;
