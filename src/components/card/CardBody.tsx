import React, { useContext } from 'react';
import View, { ViewProps, ViewRef } from '../View';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import CardContext from './CardContext';
import CardText from './CardText';
import CardTextContext from './CardTextContext';

export interface CardBodyProps extends ViewProps {}

const styles = StyleSheet.create({
  '.card-body': css`
    // flex: 1 1 auto;
    padding: $card-spacer-y $card-spacer-x;
  `,
  '.card-group .card-body': css`
    // Moves the footers of all cards to the bottom.
    flex-grow: 1; // added for bootstrap-rn
  `,
  '.card-body --text': css`
    color: $card-color;
  `,
});

// A text has no margin if it is the last child.
const markLastText = (children: React.ReactNode) => {
  const items = React.Children.toArray(children);
  const last = items[items.length - 1];

  if (!React.isValidElement(last) || last.type !== CardText) {
    return children;
  }

  return [
    ...items.slice(0, -1),
    <CardTextContext.Provider key={last.key} value>
      {last}
    </CardTextContext.Provider>,
  ];
};

function CardBody(props: CardBodyProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, textStyle, ...elementProps } = props;

  const group = useContext(CardContext)?.group;

  const classes = getStyles(styles, [
    '.card-body',
    group && '.card-group .card-body',
  ]);

  const textClasses = getStyles(styles, [`.card-body --text`]);

  return (
    <View
      {...elementProps}
      ref={ref}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      {markLastText(children)}
    </View>
  );
}

export default CardBody;
