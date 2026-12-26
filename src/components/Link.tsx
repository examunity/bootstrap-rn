import React from 'react';
import type { MouseEvent } from 'react-native';
import StyleSheet from '../style/StyleSheet';
import css from '../style/css';
import Text, { TextProps, TextRef } from './Text';
import { getStyles, each } from '../utils';
import { THEME_COLORS } from '../theme/proxies';
import { colorContrast, shadeColor, tintColor } from '../theme/functions';
import { rgba } from '../style/functions';
import useModifier from '../hooks/useModifier';
import useAction, { UseActionProps } from '../hooks/useAction';
import useMedia from '../hooks/useMedia';
import useStyle from '../hooks/useStyle';
import useInteractionState from '../hooks/useInteractionState';
import { getRole } from './Pressable';
import type { StyleValue, ThemeVariables, UseActionableProps } from '../types';

// We need to omit onPress here, because onPress can be null on UseActionableProps, but cannot be null on TextProps.
export interface LinkProps
  extends
    Omit<UseActionProps, 'onPress'>,
    Omit<UseActionableProps, 'onPress'>,
    Omit<TextProps, 'color'> {
  color?: TextProps['color'] | 'body-emphasis';
  onMouseEnter?: (event?: MouseEvent) => void;
  onMouseLeave?: (event?: MouseEvent) => void;
}

type Value = (t: ThemeVariables) => StyleValue;

const getHoverColor =
  (value: Value): Value =>
  (t) =>
    (colorContrast(value)(t) === t['color-contrast-light']
      ? shadeColor
      : tintColor)(
      value,
      t['link-shade-percentage'],
    )(t);

const getEmphasisHoverColor: Value = (t) =>
  rgba(t['body-emphasis-color'], 0.75);

const styles = StyleSheet.create({
  link: css`
    color: $link-color;
    text-decoration-color: $link-color; // added for bootstrap-rn
    text-decoration-line: $link-decoration;

    &:hover {
      color: $link-hover-color;
      text-decoration-color: $link-hover-color; // added for bootstrap-rn
      text-decoration-line: $link-hover-decoration;
    }
  `,
  ...each(THEME_COLORS, (color, value) => ({
    [`.link-${color}`]: css`
      color: ${value};
      text-decoration-color: ${value};

      &:hover {
        color: ${getHoverColor(value)};
        text-decoration-color: ${getHoverColor(value)};
      }
      &:focus {
        color: ${getHoverColor(value)};
        text-decoration-color: ${getHoverColor(value)};
      }
    `,
  })),
  '.link-body-emphasis': css`
    color: $body-emphasis-color;
    text-decoration-color: $body-emphasis-color;

    &:hover {
      color: ${getEmphasisHoverColor};
      text-decoration-color: ${getEmphasisHoverColor};
    }
    &:focus {
      color: ${getEmphasisHoverColor};
      text-decoration-color: ${getEmphasisHoverColor};
    }
  `,
});

const isLinkColor = (color: LinkProps['color']) =>
  !!color && (color in THEME_COLORS || color === 'body-emphasis');

function Link(props: LinkProps & React.RefAttributes<TextRef>) {
  const modifierProps = useModifier('useActionable', props);
  const actionProps = useAction(modifierProps);

  const {
    ref,
    children,
    // Filter hover handlers, because Text component does not have hover
    // handlers. Instead we use mouse enter/leave handlers.
    // @ts-expect-error see comment above
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onHoverIn,
    // @ts-expect-error see comment above
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onHoverOut,
    onMouseEnter: handleMouseEnter = () => {},
    onMouseLeave: handleMouseLeave = () => {},
    color,
    style,
    ...elementProps
  } = actionProps;

  const media = useMedia();

  const classes = getStyles(styles, [
    'link',
    isLinkColor(color) && `.link-${color}`,
  ]);

  const resolveStyle = useStyle([classes, style]);

  const {
    interaction,
    interactionProps: {
      onHoverIn: handleMouseEnterInteraction,
      onHoverOut: handleMouseLeaveInteraction,
      ...interactionProps
    },
  } = useInteractionState(elementProps);

  return (
    <Text
      {...elementProps}
      {...interactionProps}
      // @ts-expect-error web only event
      onMouseEnter={(event: MouseEvent) => {
        handleMouseEnter(event);
        handleMouseEnterInteraction(event);
      }}
      onMouseLeave={(event: MouseEvent) => {
        handleMouseLeave(event);
        handleMouseLeaveInteraction(event);
      }}
      ref={ref}
      // Other colors have no hover state.
      color={isLinkColor(color) ? undefined : (color as TextProps['color'])}
      role={getRole(actionProps)}
      accessible
      style={resolveStyle({
        media,
        interaction,
      })}
    >
      {children}
    </Text>
  );
}

export default Link;
