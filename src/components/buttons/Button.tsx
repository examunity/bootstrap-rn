import React, { useContext } from 'react';
import invariant from 'tiny-invariant';
import Pressable, { PressableRef, PressableProps } from '../Pressable';
import { THEME_COLORS } from '../../theme/proxies';
import { colorContrast } from '../../theme/functions';
import ButtonGroupContext, {
  ButtonGroupContextType,
} from '../button-group/ButtonGroupContext';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { getStyles, each } from '../../utils';
import { getButtonVariant } from './buttonVariant';
import useToggleButton from './useToggleButton';
import useInputGroup from '../forms/useInputGroup';
import ListContext from '../helpers/ListContext';
import Caret from '../Caret';
import Text from '../Text';
import type { ThemeVariables } from '../../types';

type ButtonThemeColors = keyof typeof THEME_COLORS | 'link';

export interface ButtonProps extends PressableProps {
  color?: ButtonThemeColors;
  size?: 'lg' | 'sm';
  outline?: boolean;
  // Shows only the caret, for a separate toggle next to a button.
  split?: boolean;
  active?: boolean;
  disabled?: boolean;
}

const styles = StyleSheet.create({
  '.btn': css`
    flex-direction: row; // added for bootstrap-rn
    justify-content: center; // added for bootstrap-rn
    // display: inline-block;
    @include platform(web) {
      // cursor: if($enable-button-pointers, pointer, null);
    }
    user-select: none;
    background-color: transparent;
    border: $btn-border-width solid transparent;
    padding: $btn-padding-y $btn-padding-x;
    // Manually declare to provide an override to the browser default
    border-radius: $btn-border-radius;
    @include transition($btn-transition);

    @include platform(web) {
      &:focus-visible {
        outline-style: none; // outline: 0;
      }
    }
  `,
  '.btn --text': css`
    font-family: $btn-font-family;
    font-weight: $btn-font-weight;
    line-height: $btn-font-size * $btn-line-height;
    color: $btn-color;
    text-align: center;
    text-decoration: none; // if($link-decoration == none, null, none);
    white-space: $btn-white-space;
    vertical-align: middle;
    font-size: $btn-font-size;
    @include transition(
      $btn-transition
    ); // added for bootstrap-rn, the text has its own color

    &:hover {
      text-decoration: ${(t: ThemeVariables) =>
        t['link-hover-decoration'] === 'underline' ? 'none' : null};
    }
  `,
  '.btn.disabled': css`
    pointer-events: none;
    opacity: $btn-disabled-opacity;
    // @include box-shadow(none);
  `,
  ...each(THEME_COLORS, (color, value) => {
    const variant = getButtonVariant(color, value);

    return {
      [`.btn-${color}`]: css`
        background-color: ${value};
        border-color: ${value};
        // @include box-shadow($btn-box-shadow);

        &:hover {
          background-color: ${variant.hoverBackground};
          border-color: ${variant.hoverBorder};
        }

        &:focus-visible {
          background-color: ${variant.hoverBackground};
          border-color: ${variant.hoverBorder};
          @include platform(web) {
            box-shadow: 0 0 0 $btn-focus-width rgba(${variant.focusShadow}, 0.5);
          }
        }

        &:active {
          background-color: ${variant.activeBackground};
          // Remove CSS gradients if they're enabled
          // background-image: if($enable-gradients, none, null);
          border-color: ${variant.activeBorder};
        }
      `,
      [`.btn-${color} --text`]: css`
        color: ${variant.color};

        &:hover {
          color: ${variant.hoverColor};
        }

        &:focus-visible {
          color: ${variant.hoverColor};
        }

        &:active {
          color: ${variant.activeColor};
        }
      `,
      [`.btn-${color}.active`]: css`
        background-color: ${variant.activeBackground};
        // Remove CSS gradients if they're enabled
        // background-image: if($enable-gradients, none, null);
        border-color: ${variant.activeBorder};
      `,
      [`.btn-${color}.active --text`]: css`
        color: ${variant.activeColor};
      `,
      [`.btn-${color}.disabled`]: css`
        background-color: ${value};
        // Remove CSS gradients if they're enabled
        // background-image: if($enable-gradients, none, null);
        border-color: ${value};
      `,
      [`.btn-${color}.disabled --text`]: css`
        color: ${variant.color};
      `,
      [`.btn-outline-${color}`]: css`
        border-color: ${value};

        &:hover {
          background-color: ${value};
          border-color: ${value};
        }

        &:focus-visible {
          background-color: ${value};
          border-color: ${value};
          @include platform(web) {
            box-shadow: 0 0 0 $btn-focus-width rgba(${value}, 0.5);
          }
        }

        &:active {
          background-color: ${value};
          border-color: ${value};
        }
      `,
      [`.btn-outline-${color} --text`]: css`
        color: ${value};

        &:hover {
          color: ${colorContrast(value)};
        }

        &:focus-visible {
          color: ${colorContrast(value)};
        }

        &:active {
          color: ${colorContrast(value)};
        }
      `,
      [`.btn-outline-${color}.active`]: css`
        background-color: ${value};
        border-color: ${value};
      `,
      [`.btn-outline-${color}.active --text`]: css`
        color: ${colorContrast(value)};
      `,
      [`.btn-outline-${color}.disabled`]: css`
        background-color: transparent;
      `,
      [`.btn-outline-${color}.disabled --text`]: css`
        color: ${value};
      `,
    };
  }),
  '.btn-link': css`
    @include platform(web) {
      &:focus-visible {
        box-shadow: 0 0 0 $btn-focus-width rgba($btn-link-focus-shadow-rgb, 0.5);
      }
    }
  `,
  '.btn-link --text': css`
    font-weight: $font-weight-normal;
    color: $btn-link-color;
    text-decoration-color: $btn-link-color; // added for bootstrap-rn
    text-decoration-line: $link-decoration;

    &:hover {
      color: $btn-link-hover-color;
      text-decoration-color: $btn-link-hover-color; // added for bootstrap-rn
      text-decoration-line: $link-hover-decoration;
    }

    &:focus-visible {
      text-decoration-line: $link-hover-decoration;
    }

    &:active {
      color: $btn-link-hover-color; // added for bootstrap-rn, there is no hover on native
      text-decoration-color: $btn-link-hover-color; // added for bootstrap-rn
    }
  `,
  '.btn-link.disabled --text': css`
    color: $btn-link-disabled-color;
    text-decoration-color: $btn-link-disabled-color; // added for bootstrap-rn
  `,
  '.btn-lg': css`
    padding: $btn-padding-y-lg $btn-padding-x-lg;
    // Manually declare to provide an override to the browser default
    border-radius: $btn-border-radius-lg;
  `,
  '.btn-lg --text': css`
    line-height: $btn-font-size-lg * $btn-line-height;
    font-size: $btn-font-size-lg;
  `,
  '.btn-sm': css`
    padding: $btn-padding-y-sm $btn-padding-x-sm;
    // Manually declare to provide an override to the browser default
    border-radius: $btn-border-radius-sm;
  `,
  '.btn-sm --text': css`
    line-height: $btn-font-size-sm * $btn-line-height;
    font-size: $btn-font-size-sm;
  `,
  '.btn-group > .btn': css`
    position: relative;
    // flex: 1 1 auto;

    &:hover {
      z-index: 1;
    }
    &:focus-visible {
      z-index: 1;
    }
    &:active {
      z-index: 1;
    }
  `,
  '.btn-group > .btn.active': css`
    z-index: 2; // 1;
  `,
  '.btn-group > .btn:not(:first-child)': css`
    margin-left: -$btn-border-width;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  `,
  '.btn-group > .btn:not(:last-child)': css`
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  `,
  '.btn-group-vertical > .btn': css`
    width: 100%;
  `,
  '.btn-group-vertical > .btn:not(:first-child)': css`
    margin-top: -$btn-border-width;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  `,
  '.btn-group-vertical > .btn:not(:last-child)': css`
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  `,
  '.dropdown-toggle-split': css`
    padding-right: $btn-padding-x * 0.75;
    padding-left: $btn-padding-x * 0.75;
  `,
  '.btn-sm + .dropdown-toggle-split': css`
    padding-right: $btn-padding-x-sm * 0.75;
    padding-left: $btn-padding-x-sm * 0.75;
  `,
  '.btn-lg + .dropdown-toggle-split': css`
    padding-right: $btn-padding-x-lg * 0.75;
    padding-left: $btn-padding-x-lg * 0.75;
  `,
});

const caretStyle = { marginLeft: 0, marginRight: 0 };

const getVariant = (color: ButtonThemeColors, outline?: boolean) => {
  if (outline) {
    return `.btn-outline-${color}`;
  }

  return `.btn-${color}`;
};

const hasSize = (
  value: string,
  group: ButtonGroupContextType | null,
  size?: string,
) => {
  if (size !== undefined || !group) {
    return size === value;
  }

  return group.size === value;
};

function Button(props: ButtonProps & React.RefAttributes<PressableRef>) {
  const {
    ref,
    children,
    color = 'primary',
    size,
    outline = false,
    split = false,
    caret,
    active = false,
    disabled = false,
    style,
    activeStyle,
    textStyle,
    activeTextStyle,
    ...elementProps
  } = props;

  invariant(
    color !== 'link' || !outline,
    'Button link variant is only available as non outline style.',
  );

  const listItem = useContext(ListContext);
  const group = useContext(ButtonGroupContext);

  const inputGroup = useInputGroup('btn');

  // A button group has priority over the input group around it.
  const sizeGroup = group ?? inputGroup;
  const large = hasSize('lg', sizeGroup, size);
  const small = hasSize('sm', sizeGroup, size);
  const groupName = group?.vertical ? '.btn-group-vertical' : '.btn-group';

  const classes = getStyles(styles, [
    '.btn',
    getVariant(color, outline),
    disabled && '.btn.disabled',
    disabled && `${getVariant(color, outline)}.disabled`,
    large && '.btn-lg',
    small && '.btn-sm',
    split && '.dropdown-toggle-split',
    split && small && '.btn-sm + .dropdown-toggle-split',
    split && large && '.btn-lg + .dropdown-toggle-split',
    group && '.btn-group > .btn',
    group && active && '.btn-group > .btn.active',
    group?.vertical && '.btn-group-vertical > .btn',
    group && !listItem?.first && `${groupName} > .btn:not(:first-child)`,
    group && !listItem?.last && `${groupName} > .btn:not(:last-child)`,
  ]);

  const activeClasses = getStyles(styles, [
    `${getVariant(color, outline)}.active`,
  ]);

  const textClasses = getStyles(styles, [
    '.btn --text',
    `${getVariant(color, outline)} --text`,
    disabled && `${getVariant(color, outline)}.disabled --text`,
    large && '.btn-lg --text',
    small && '.btn-sm --text',
  ]);

  const activeTextClasses = getStyles(styles, [
    `${getVariant(color, outline)}.active --text`,
  ]);

  return (
    <Pressable
      {...elementProps}
      ref={ref}
      caret={split ? false : caret}
      active={active}
      disabled={disabled}
      style={[...classes, ...(group ? [] : inputGroup.classes), style]}
      activeStyle={[...activeClasses, activeStyle]}
      textStyle={[...textClasses, textStyle]}
      activeTextStyle={[...activeTextClasses, activeTextStyle]}
    >
      {children}
      {split && (
        <>
          {/* A text without width, so that the button has the same height. */}
          <Text>{'\u200B'}</Text>
          <Caret
            direction={typeof caret === 'object' ? caret.direction : 'down'}
            color={typeof caret === 'object' ? caret.color : undefined}
            style={caretStyle}
          />
        </>
      )}
    </Pressable>
  );
}

export default Object.assign(Button, {
  useToggle: useToggleButton,
});
