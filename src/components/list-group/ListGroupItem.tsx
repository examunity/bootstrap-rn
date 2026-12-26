import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles, each } from '../../utils';
import {
  GRID_BREAKPOINTS,
  THEME_COLORS,
  THEME_COLORS_BG_SUBTLE,
  THEME_COLORS_BORDER_SUBTLE,
  THEME_COLORS_TEXT,
} from '../../theme/proxies';
import { infix } from '../../theme/breakpoints';
import useForcedContext from '../../hooks/useForcedContext';
import ListContext from '../helpers/ListContext';
import ListGroupContext, { ListGroupHorizontal } from './ListGroupContext';
import ListGroupItemContent from './ListGroupItemContent';

export interface ListGroupItemProps extends ViewProps {
  color?: keyof typeof THEME_COLORS;
  active?: boolean;
  disabled?: boolean;
}

type Position = {
  first: boolean;
  last: boolean;
  active: boolean;
};

export const styles = StyleSheet.create({
  '.list-group-item': css`
    position: relative;
    // display: block;
    padding: $list-group-item-padding-y $list-group-item-padding-x;
    background-color: $list-group-bg;
    border: $list-group-border-width solid $list-group-border-color;
  `,
  '.list-group-item --text': css`
    color: $list-group-color;
    text-decoration: none; // if($link-decoration == none, null, none);
  `,
  '.list-group-item:first-child': css`
    border-top-left-radius: $list-group-border-radius;
    border-top-right-radius: $list-group-border-radius;
  `,
  '.list-group-item:last-child': css`
    border-bottom-left-radius: $list-group-border-radius;
    border-bottom-right-radius: $list-group-border-radius;
  `,
  '.list-group-item.disabled': css`
    pointer-events: none;
    background-color: $list-group-disabled-bg;
  `,
  '.list-group-item.disabled --text': css`
    color: $list-group-disabled-color;
  `,
  '.list-group-item.active': css`
    z-index: 2; // Place active items above their siblings for proper border styling
    background-color: $list-group-active-bg;
    border-color: $list-group-active-border-color;
  `,
  '.list-group-item.active --text': css`
    color: $list-group-active-color;
  `,
  '.list-group-item + .list-group-item': css`
    border-top-width: 0;
  `,
  '.list-group-item + .list-group-item.active': css`
    margin-top: -$list-group-border-width;
    border-top-width: $list-group-border-width;
  `,
  '.list-group-numbered > .list-group-item': css`
    flex-direction: row; // added for bootstrap-rn
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) => {
    const name = `.list-group-horizontal${infix(breakpoint)} > .list-group-item`;

    return {
      [`${name}:first-child:not(:last-child)`]: css`
        @include media-breakpoint-up(${breakpoint}) {
          border-bottom-left-radius: $list-group-border-radius;
          border-top-right-radius: 0;
        }
      `,
      [`${name}:last-child:not(:first-child)`]: css`
        @include media-breakpoint-up(${breakpoint}) {
          border-top-right-radius: $list-group-border-radius;
          border-bottom-left-radius: 0;
        }
      `,
      [`${name}.active`]: css`
        @include media-breakpoint-up(${breakpoint}) {
          margin-top: 0;
        }
      `,
      [`${name} + .list-group-item`]: css`
        @include media-breakpoint-up(${breakpoint}) {
          border-top-width: $list-group-border-width;
          border-left-width: 0;
        }
      `,
      [`${name} + .list-group-item.active`]: css`
        @include media-breakpoint-up(${breakpoint}) {
          margin-left: -$list-group-border-width;
          border-left-width: $list-group-border-width;
        }
      `,
    };
  }),
  '.list-group-item-flush': css`
    border-top-left-radius: 0; // added for bootstrap-rn
    border-top-right-radius: 0; // added for bootstrap-rn
    border-bottom-left-radius: 0; // added for bootstrap-rn
    border-bottom-right-radius: 0; // added for bootstrap-rn
    border-top-width: 0;
    border-right-width: 0;
    border-bottom-width: $list-group-border-width;
    border-left-width: 0;
  `,
  '.list-group-item-flush:last-child': css`
    border-bottom-width: 0;
  `,
  '.list-group-item-flush + .list-group-item-flush.active': css`
    border-top-width: $list-group-border-width; // added for bootstrap-rn
  `,
  ...each(THEME_COLORS, (state) => ({
    [`.list-group-item-${state}`]: css`
      background-color: ${THEME_COLORS_BG_SUBTLE[state]};
      border-color: ${THEME_COLORS_BORDER_SUBTLE[state]};
    `,
    [`.list-group-item-${state} --text`]: css`
      color: ${THEME_COLORS_TEXT[state]};
    `,
    [`.list-group-item-${state}.active`]: css`
      background-color: ${THEME_COLORS_TEXT[state]};
      border-color: ${THEME_COLORS_TEXT[state]};
    `,
    [`.list-group-item-${state}.active --text`]: css`
      color: ${THEME_COLORS_BG_SUBTLE[state]};
    `,
  })),
});

export const getHorizontalClasses = (
  horizontal: ListGroupHorizontal | undefined,
  { first, last, active }: Position,
) => {
  if (!horizontal) {
    return [];
  }

  const name = `.list-group-horizontal${
    horizontal === true ? '' : infix(horizontal)
  } > .list-group-item`;

  return [
    first && !last && `${name}:first-child:not(:last-child)`,
    last && !first && `${name}:last-child:not(:first-child)`,
    active && `${name}.active`,
    !first && `${name} + .list-group-item`,
    !first && active && `${name} + .list-group-item.active`,
  ];
};

function ListGroupItem(
  props: ListGroupItemProps & React.RefAttributes<ViewRef>,
) {
  const {
    ref,
    children,
    color,
    active = false,
    disabled = false,
    style,
    textStyle,
    ...elementProps
  } = props;

  const { first, last } = useForcedContext(ListContext);
  const { flush, numbered, horizontal } = useForcedContext(ListGroupContext);

  const classes = getStyles(styles, [
    '.list-group-item',
    first && '.list-group-item:first-child',
    last && '.list-group-item:last-child',
    color && `.list-group-item-${color}`,
    disabled && '.list-group-item.disabled',
    active && '.list-group-item.active',
    active && color && `.list-group-item-${color}.active`,
    !first && '.list-group-item + .list-group-item',
    !first && active && '.list-group-item + .list-group-item.active',
    numbered && '.list-group-numbered > .list-group-item',
    ...getHorizontalClasses(horizontal, { first, last, active }),
    flush && '.list-group-item-flush',
    flush && last && '.list-group-item-flush:last-child',
    !first &&
      flush &&
      active &&
      '.list-group-item-flush + .list-group-item-flush.active',
  ]);

  const textClasses = getStyles(styles, [
    '.list-group-item --text',
    color && `.list-group-item-${color} --text`,
    disabled && '.list-group-item.disabled --text',
    active && '.list-group-item.active --text',
    active && color && `.list-group-item-${color}.active --text`,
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
      <ListGroupItemContent>{children}</ListGroupItemContent>
    </View>
  );
}

export default ListGroupItem;
