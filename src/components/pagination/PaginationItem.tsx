import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles } from '../../utils';
import View, { ViewProps, ViewRef } from '../View';
import useForcedContext from '../../hooks/useForcedContext';
import ListContext from '../helpers/ListContext';
import PaginationContext from './PaginationContext';

export interface PaginationItemProps extends ViewProps {
  active?: boolean;
  disabled?: boolean;
}

const styles = StyleSheet.create({
  '.pagination-item': css`
    padding: $pagination-padding-y $pagination-padding-x;
    background-color: $pagination-bg;
    border: $pagination-border-width solid $pagination-border-color;
    @include transition($pagination-transition);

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
    @include transition(
      $pagination-transition
    ); // added for bootstrap-rn, the text has its own color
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
  '.pagination-sm .pagination-item': css`
    padding: $pagination-padding-y-sm $pagination-padding-x-sm;
  `,
  '.pagination-sm .pagination-item --text': css`
    font-size: $font-size-sm;
    line-height: $font-size-sm * $line-height-base; // added for bootstrap-rn
  `,
  '.pagination-sm .pagination-item:first-child': css`
    border-top-left-radius: $pagination-border-radius-sm;
    border-bottom-left-radius: $pagination-border-radius-sm;
  `,
  '.pagination-sm .pagination-item:last-child': css`
    border-top-right-radius: $pagination-border-radius-sm;
    border-bottom-right-radius: $pagination-border-radius-sm;
  `,
  '.pagination-lg .pagination-item': css`
    padding: $pagination-padding-y-lg $pagination-padding-x-lg;
  `,
  '.pagination-lg .pagination-item --text': css`
    font-size: $font-size-lg;
    line-height: $font-size-lg * $line-height-base; // added for bootstrap-rn
  `,
  '.pagination-lg .pagination-item:first-child': css`
    border-top-left-radius: $pagination-border-radius-lg;
    border-bottom-left-radius: $pagination-border-radius-lg;
  `,
  '.pagination-lg .pagination-item:last-child': css`
    border-top-right-radius: $pagination-border-radius-lg;
    border-bottom-right-radius: $pagination-border-radius-lg;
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
  const { size } = useForcedContext(PaginationContext);

  const classes = getStyles(styles, [
    '.pagination-item',
    !first && '.pagination-item:not(:first-child)',
    first && '.pagination-item:first-child',
    last && '.pagination-item:last-child',
    active && '.pagination-item.active',
    disabled && '.pagination-item.disabled',
    size && `.pagination-${size} .pagination-item`,
    size && first && `.pagination-${size} .pagination-item:first-child`,
    size && last && `.pagination-${size} .pagination-item:last-child`,
  ]);

  const textClasses = getStyles(styles, [
    '.pagination-item --text',
    active && '.pagination-item.active --text',
    disabled && '.pagination-item.disabled --text',
    size && `.pagination-${size} .pagination-item --text`,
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
