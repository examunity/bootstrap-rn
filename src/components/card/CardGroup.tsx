import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import useList from '../../hooks/useList';
import CardGroupContext from './CardGroupContext';

export interface CardGroupProps extends ViewProps {}

const styles = StyleSheet.create({
  '.card-group': css`
    @include media-breakpoint-up(sm) {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
    }
  `,
});

function CardGroup(props: CardGroupProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, ...elementProps } = props;

  const list = useList(children);

  const classes = getStyles(styles, ['.card-group']);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      <CardGroupContext.Provider value>{list}</CardGroupContext.Provider>
    </View>
  );
}

export default CardGroup;
