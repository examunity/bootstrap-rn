import React, { useContext, useMemo } from 'react';
import View, { ViewProps, ViewRef } from '../View';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles, each } from '../../utils';
import { THEME_COLORS } from '../../theme/proxies';
import { colorContrast } from '../../theme/functions';
import useList from '../../hooks/useList';
import ListContext from '../helpers/ListContext';
import CardBody from './CardBody';
import CardHeader from './CardHeader';
import CardFooter from './CardFooter';
import CardTitle from './CardTitle';
import CardSubtitle from './CardSubtitle';
import CardText from './CardText';
import CardImage from './CardImage';
import CardImageOverlay from './CardImageOverlay';
import CardGroup from './CardGroup';
import CardContext from './CardContext';
import CardGroupContext from './CardGroupContext';

export interface CardProps extends ViewProps {
  color?: keyof typeof THEME_COLORS;
}

const styles = StyleSheet.create({
  '.card': css`
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    height: $card-height;
    // word-wrap: break-word;
    background-color: $card-bg;
    // background-clip: border-box;
    border: $card-border-width solid $card-border-color;
    border-radius: $card-border-radius;
    // @include box-shadow($card-box-shadow);
  `,
  ...each(THEME_COLORS, (color, value) => ({
    [`.text-bg-${color}`]: css`
      background-color: ${value};
    `,
    [`.text-bg-${color} --text`]: css`
      color: ${colorContrast(value)};
    `,
  })),
  // The child selector allows nested ".card" within ".card-group"
  // to display properly.
  '.card-group > .card': css`
    margin-bottom: $card-group-margin;

    @include media-breakpoint-up(sm) {
      // Flexbugs #4: https://github.com/philipwalton/flexbugs#flexbug-4
      flex: 1 0 0%;
      margin-bottom: 0;
    }
  `,
  '.card-group > .card:not(:first-child)': css`
    @include media-breakpoint-up(sm) {
      margin-left: 0;
      border-left-width: 0;
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
  `,
  '.card-group > .card:not(:last-child)': css`
    @include media-breakpoint-up(sm) {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
  `,
});

function Card(props: CardProps & React.RefAttributes<ViewRef>) {
  const { ref, children, color, style, textStyle, ...elementProps } = props;

  const listItem = useContext(ListContext);
  const grouped = useContext(CardGroupContext);

  const list = useList(children);

  const first = !!listItem?.first;
  const last = !!listItem?.last;

  const classes = getStyles(styles, [
    '.card',
    color && `.text-bg-${color}`,
    grouped && '.card-group > .card',
    grouped && !first && '.card-group > .card:not(:first-child)',
    grouped && !last && '.card-group > .card:not(:last-child)',
  ]);
  const textClasses = getStyles(styles, [color && `.text-bg-${color} --text`]);

  const contextValue = useMemo(
    () => ({ group: grouped ? { first, last } : null }),
    [grouped, first, last],
  );

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[classes, style]}
      textStyle={color || textStyle ? [textClasses, textStyle] : undefined}
    >
      <CardContext.Provider value={contextValue}>
        <CardGroupContext.Provider value={false}>
          {list}
        </CardGroupContext.Provider>
      </CardContext.Provider>
    </View>
  );
}

export default Object.assign(Card, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
  Title: CardTitle,
  Subtitle: CardSubtitle,
  Text: CardText,
  Image: CardImage,
  ImageOverlay: CardImageOverlay,
  Group: CardGroup,
});
