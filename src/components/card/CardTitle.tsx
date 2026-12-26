import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Heading, { HeadingProps } from '../Heading';
import { getStyles } from '../../utils';
import type { TextRef } from '../Text';

export interface CardTitleProps extends Omit<HeadingProps, 'size'> {
  size?: HeadingProps['size'];
}

const styles = StyleSheet.create({
  '.card-title': css`
    margin-bottom: $card-title-spacer-y;
    color: $card-title-color;
  `,
});

function CardTitle(props: CardTitleProps & React.RefAttributes<TextRef>) {
  const { ref, size = 5, style, ...elementProps } = props;

  const classes = getStyles(styles, ['.card-title']);

  return (
    <Heading {...elementProps} ref={ref} size={size} style={[classes, style]} />
  );
}

export default CardTitle;
