import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Heading, { HeadingProps } from '../Heading';
import { getStyles } from '../../utils';
import type { TextRef } from '../Text';

export interface CardSubtitleProps extends Omit<HeadingProps, 'size'> {
  size?: HeadingProps['size'];
}

const styles = StyleSheet.create({
  '.card-subtitle': css`
    margin-top: -0.5 * $card-title-spacer-y;
    margin-bottom: 0;
    color: $card-subtitle-color;
  `,
});

function CardSubtitle(props: CardSubtitleProps & React.RefAttributes<TextRef>) {
  const { ref, size = 6, style, ...elementProps } = props;

  const classes = getStyles(styles, ['.card-subtitle']);

  return (
    <Heading {...elementProps} ref={ref} size={size} style={[classes, style]} />
  );
}

export default CardSubtitle;
