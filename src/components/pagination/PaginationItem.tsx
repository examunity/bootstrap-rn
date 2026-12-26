import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import View, { ViewProps, ViewRef } from '../View';
import useForcedContext from '../../hooks/useForcedContext';
import ListContext from '../helpers/ListContext';

export interface PaginationItemProps extends ViewProps {
  active?: boolean;
  disabled?: boolean;
}

const styles = StyleSheet.create({
  '.pagination-item': css`
    padding: $pagination-padding-y $pagination-padding-x;
    background-color: $pagination-bg;
    border: $pagination-border-width solid $pagination-border-color;

    &:hover {
      background-color: $pagination-hover-bg;
      border-color: $pagination-hover-border-color;
    }

    &:focus {
      background-color: $pagination-focus-bg;
      @include platform(web) {
        outline-style: none; // $pagination-focus-outline
        box-shadow: $pagination-focus-box-shadow;
      }
    }
  `,
  '.pagination-item --text': css`
    font-size: $pagination-font-size;
    line-height: $pagination-font-size * $line-height-base; // added for bootstrap-rn
    color: $pagination-color;
  `,
  '.pagination-item:not(:first-child)': css`
    margin-left: $pagination-margin-start;
  `,
  '.pagination-item:first-child': css`
    border-top-left-radius: $pagination-border-radius;
    border-bottom-left-radius: $pagination-border-radius;
  `,
  '.pagination-item:last-child': css`
    border-top-right-radius: $pagination-border-radius;
    border-bottom-right-radius: $pagination-border-radius;
  `,
  '.pagination-item.active': css`
    z-index: 3;
    background-color: $pagination-active-bg;
    border-color: $pagination-active-border-color;
  `,
  '.pagination-item.active --text': css`
    color: $pagination-active-color;
  `,
  '.pagination-item.disabled': css`
    pointer-events: none;
    background-color: $pagination-disabled-bg;
    border-color: $pagination-disabled-border-color;
  `,
  '.pagination-item.disabled --text': css`
    color: $pagination-disabled-color;
  `,
});

function PaginationItem(
  props: PaginationItemProps & React.RefAttributes<ViewRef>,
) {
  const {
    ref,
    children,
    active = false,
    disabled = false,
    style,
    textStyle,
    ...elementProps
  } = props;

  const { first, last } = useForcedContext(ListContext);

  const classes = getStyles(styles, [
    '.pagination-item',
    !first && '.pagination-item:not(:first-child)',
    first && '.pagination-item:first-child',
    last && '.pagination-item:last-child',
    active && '.pagination-item.active',
    disabled && '.pagination-item.disabled',
  ]);

  const textClasses = getStyles(styles, [
    '.pagination-item --text',
    active && '.pagination-item.active --text',
    disabled && '.pagination-item.disabled --text',
  ]);

  const role = Platform.OS === 'web' ? 'listitem' : undefined;

  return (
    <View
      {...elementProps}
      ref={ref}
      role={role}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      {children}
    </View>
  );
}

export default PaginationItem;
