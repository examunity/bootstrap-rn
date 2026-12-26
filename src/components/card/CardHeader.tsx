import React, { useContext } from 'react';
import View, { ViewProps, ViewRef } from '../View';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import ListContext from '../helpers/ListContext';
import CardContext from './CardContext';
import CardHeaderContext from './CardHeaderContext';

export interface CardHeaderProps extends ViewProps {}

const styles = StyleSheet.create({
  '.card-header': css`
    padding: $card-cap-padding-y $card-cap-padding-x;
    background-color: $card-cap-bg;
    border-bottom-width: $card-border-width;
    border-style: solid;
    border-color: $card-border-color;
  `,
  '.card-header:first-child': css`
    border-radius: $card-inner-border-radius $card-inner-border-radius 0 0;
  `,
  '.card-group > .card:not(:last-child) > .card-header': css`
    @include media-breakpoint-up(sm) {
      border-top-right-radius: 0;
    }
  `,
  '.card-group > .card:not(:first-child) > .card-header': css`
    @include media-breakpoint-up(sm) {
      border-top-left-radius: 0;
    }
  `,
  '.card-header --text': css`
    margin-bottom: 0; // Removes the default margin-bottom of <hN>
    color: $card-cap-color;
  `,
});

function CardHeader(props: CardHeaderProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, textStyle, ...elementProps } = props;

  const group = useContext(CardContext)?.group;
  const listItem = useContext(ListContext);

  const classes = getStyles(styles, [
    '.card-header',
    // Other elements like an image might be the first child instead.
    (!listItem || listItem.first) && '.card-header:first-child',
    group &&
      !group.last &&
      '.card-group > .card:not(:last-child) > .card-header',
    group &&
      !group.first &&
      '.card-group > .card:not(:first-child) > .card-header',
  ]);

  const textClasses = getStyles(styles, ['.card-header --text']);

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      <CardHeaderContext.Provider value>{children}</CardHeaderContext.Provider>
    </View>
  );
}

export default CardHeader;
