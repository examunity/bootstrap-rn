import React, { useContext } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Paragraph, { ParagraphProps } from '../type/Paragraph';
import { getStyles } from '../../utils';
import CardTextContext from './CardTextContext';
import type { TextRef } from '../Text';

export interface CardTextProps extends ParagraphProps {}

const styles = StyleSheet.create({
  '.card-text:last-child': css`
    margin-bottom: 0;
  `,
});

function CardText(props: CardTextProps & React.RefAttributes<TextRef>) {
  const { ref, style, ...elementProps } = props;

  const last = useContext(CardTextContext);

  const classes = getStyles(styles, [last && '.card-text:last-child']);

  return <Paragraph {...elementProps} ref={ref} style={[classes, style]} />;
}

export default CardText;
