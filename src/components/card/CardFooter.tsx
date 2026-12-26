import React, { useContext } from 'react';
import View, { ViewProps, ViewRef } from '../View';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import ListContext from '../helpers/ListContext';
import CardContext from './CardContext';

export interface CardFooterProps extends ViewProps {}

const styles = StyleSheet.create({
  '.card-footer': css`
    padding: $card-cap-padding-y $card-cap-padding-x;
    background-color: $card-cap-bg;
    border-top-width: $card-border-width;
    border-style: solid;
    border-color: $card-border-color;
  `,
  '.card-footer:last-child': css`
    border-radius: 0 0 $card-inner-border-radius $card-inner-border-radius;
  `,
  '.card-group > .card:not(:last-child) > .card-footer': css`
    @include media-breakpoint-up(sm) {
      border-bottom-right-radius: 0;
    }
  `,
  '.card-group > .card:not(:first-child) > .card-footer': css`
    @include media-breakpoint-up(sm) {
      border-bottom-left-radius: 0;
    }
  `,
  '.card-footer --text': css`
    color: $card-cap-color;
  `,
});

function CardFooter(props: CardFooterProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, textStyle, ...elementProps } = props;

  const group = useContext(CardContext)?.group;
  const listItem = useContext(ListContext);

  const classes = getStyles(styles, [
    '.card-footer',
    // Other elements like an image might be the last child instead.
    (!listItem || listItem.last) && '.card-footer:last-child',
    group &&
      !group.last &&
      '.card-group > .card:not(:last-child) > .card-footer',
    group &&
      !group.first &&
      '.card-group > .card:not(:first-child) > .card-footer',
  ]);

  const textClasses = getStyles(styles, ['.card-footer --text']);

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      {children}
    </View>
  );
}

export default CardFooter;
