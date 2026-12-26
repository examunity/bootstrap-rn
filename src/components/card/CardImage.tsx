import React, { useContext } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Image, { ImageProps, ImageRef } from '../Image';
import { getStyles } from '../../utils';
import CardContext from './CardContext';

export interface CardImageProps extends ImageProps {
  // Side of the card with rounded corners, all sides by default.
  placement?: 'top' | 'bottom';
}

const styles = StyleSheet.create({
  '.card-img': css`
    width: 100%; // Required because we use flexbox and this inherently applies align-self: stretch
  `,
  '.card-img-top': css`
    border-top-left-radius: $card-inner-border-radius;
    border-top-right-radius: $card-inner-border-radius;
  `,
  '.card-img-bottom': css`
    border-bottom-left-radius: $card-inner-border-radius;
    border-bottom-right-radius: $card-inner-border-radius;
  `,
  '.card-group > .card:not(:last-child) > .card-img-top': css`
    @include media-breakpoint-up(sm) {
      border-top-right-radius: 0;
    }
  `,
  '.card-group > .card:not(:last-child) > .card-img-bottom': css`
    @include media-breakpoint-up(sm) {
      border-bottom-right-radius: 0;
    }
  `,
  '.card-group > .card:not(:first-child) > .card-img-top': css`
    @include media-breakpoint-up(sm) {
      border-top-left-radius: 0;
    }
  `,
  '.card-group > .card:not(:first-child) > .card-img-bottom': css`
    @include media-breakpoint-up(sm) {
      border-bottom-left-radius: 0;
    }
  `,
});

// The image needs a height or an aspect ratio, as React Native doesn't know the
// size of it.
function CardImage(props: CardImageProps & React.RefAttributes<ImageRef>) {
  const { ref, placement, style, ...elementProps } = props;

  const group = useContext(CardContext)?.group;

  const top = placement !== 'bottom';
  const bottom = placement !== 'top';

  const classes = getStyles(styles, [
    '.card-img',
    top && '.card-img-top',
    bottom && '.card-img-bottom',
    top &&
      group &&
      !group.last &&
      '.card-group > .card:not(:last-child) > .card-img-top',
    bottom &&
      group &&
      !group.last &&
      '.card-group > .card:not(:last-child) > .card-img-bottom',
    top &&
      group &&
      !group.first &&
      '.card-group > .card:not(:first-child) > .card-img-top',
    bottom &&
      group &&
      !group.first &&
      '.card-group > .card:not(:first-child) > .card-img-bottom',
  ]);

  return <Image {...elementProps} ref={ref} style={[classes, style]} />;
}

export default CardImage;
