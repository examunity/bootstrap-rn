import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Pressable, { PressableRef, PressableProps } from '../Pressable';
import { getStyles, each } from '../../utils';
import { THEME_COLORS, THEME_COLORS_BORDER_SUBTLE } from '../../theme/proxies';
import useModifier from '../../hooks/useModifier';
import useForcedContext from '../../hooks/useForcedContext';
import { getHorizontalClasses, styles as baseStyles } from './ListGroupItem';
import ListContext from '../helpers/ListContext';
import ListGroupContext from './ListGroupContext';
import ListGroupItemContent from './ListGroupItemContent';
import type { UseTabbableProps } from '../../types';

export interface ListGroupItemActionProps
  extends UseTabbableProps, PressableProps {
  color?: keyof typeof THEME_COLORS;
}

const actionStyles = StyleSheet.create({
  '.list-group-item-action': css`
    flex-shrink: 1; // added for bootstrap-rn
    width: 100%; // For "<button>"s (anchors become 100% by default though)

    // Hover state
    &:hover {
      z-index: 1; // Place hover/focus items above their siblings for proper border styling
      background-color: $list-group-hover-bg;
    }

    &:focus {
      z-index: 1; // Place hover/focus items above their siblings for proper border styling
      background-color: $list-group-hover-bg;
    }

    &:active {
      background-color: $list-group-action-active-bg;
    }
  `,
  '.list-group-item-action --text': css`
    color: $list-group-action-color;
    // text-align: inherit; // For "<button>"s (anchors inherit)

    // Hover state
    &:hover {
      color: $list-group-action-hover-color;
      text-decoration: none;
    }

    &:focus {
      color: $list-group-action-hover-color;
      text-decoration: none;
    }

    &:active {
      color: $list-group-action-active-color;
    }
  `,
  ...each(THEME_COLORS, (state) => ({
    [`.list-group-item-${state}-action`]: css`
      &:hover {
        background-color: ${THEME_COLORS_BORDER_SUBTLE[state]};
      }

      &:focus {
        background-color: ${THEME_COLORS_BORDER_SUBTLE[state]};
      }

      &:active {
        background-color: ${THEME_COLORS_BORDER_SUBTLE[state]};
      }
    `,
    [`.list-group-item-${state}-action --text`]: css`
      &:hover {
        color: $body-emphasis-color;
      }

      &:focus {
        color: $body-emphasis-color;
      }

      &:active {
        color: $body-emphasis-color;
      }
    `,
  })),
});

function ListGroupItemAction(
  props: ListGroupItemActionProps & React.RefAttributes<PressableRef>,
) {
  const modifierProps = useModifier('useTabbable', props);

  const {
    ref,
    children,
    color,
    active = false,
    disabled = false,
    style,
    activeStyle,
    textStyle,
    activeTextStyle,
    ...elementProps
  } = modifierProps;

  const { first, last } = useForcedContext(ListContext);
  const { flush, numbered, horizontal } = useForcedContext(ListGroupContext);

  const styles = { ...baseStyles, ...actionStyles };

  const classes = getStyles(styles, [
    '.list-group-item',
    '.list-group-item-action',
    color && `.list-group-item-${color}`,
    color && `.list-group-item-${color}-action`,
    first && '.list-group-item:first-child',
    last && '.list-group-item:last-child',
    disabled && '.list-group-item.disabled',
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

  const activeClasses = getStyles(styles, [
    '.list-group-item.active',
    color && `.list-group-item-${color}.active`,
  ]);

  const textClasses = getStyles(styles, [
    '.list-group-item --text',
    color && `.list-group-item-${color} --text`,
    '.list-group-item-action --text',
    color && `.list-group-item-${color}-action --text`,
    disabled && '.list-group-item.disabled --text',
  ]);

  const activeTextClasses = getStyles(styles, [
    '.list-group-item.active --text',
    color && `.list-group-item-${color}.active --text`,
  ]);

  const role = Platform.OS === 'web' ? 'listitem' : undefined;

  return (
    <Pressable
      {...elementProps}
      ref={ref}
      role={role}
      active={active}
      disabled={disabled}
      style={[...classes, style]}
      activeStyle={[...activeClasses, activeStyle]}
      textStyle={[...textClasses, textStyle]}
      activeTextStyle={[...activeTextClasses, activeTextStyle]}
    >
      <ListGroupItemContent>{children}</ListGroupItemContent>
    </Pressable>
  );
}

export default ListGroupItemAction;
