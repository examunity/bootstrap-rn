import React, { useMemo, useState } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { rgba } from '../../style/functions';
import Pressable, { PressableProps, PressableRef } from '../Pressable';
import { getStyles } from '../../utils';
import type { ThemeVariables } from '../../types';
import IconLinkContext from './IconLinkContext';
import IconLinkIcon from './IconLinkIcon';

export interface IconLinkProps extends PressableProps {
  // Moves the icon to the right on hover.
  hover?: boolean;
}

const getDecorationColor = (name: string) => (t: ThemeVariables) =>
  rgba(t[name], 0.5);

const styles = StyleSheet.create({
  '.icon-link': css`
    flex-direction: row; // added for bootstrap-rn
    align-self: flex-start; // display: inline-flex;
    gap: $icon-link-gap;
    align-items: center;
  `,
  '.icon-link --text': css`
    color: $link-color;
    text-decoration-line: $link-decoration;
    text-decoration-color: ${getDecorationColor('link-color')};
    @include platform(web) {
      text-underline-offset: $icon-link-underline-offset;
    }

    &:hover {
      color: $link-hover-color;
      text-decoration-color: ${getDecorationColor('link-hover-color')};
      text-decoration-line: $link-hover-decoration;
    }
  `,
});

function IconLink(props: IconLinkProps & React.RefAttributes<PressableRef>) {
  const {
    ref,
    children,
    hover = false,
    onHoverIn,
    onHoverOut,
    role = 'link',
    style,
    textStyle,
    ...elementProps
  } = props;

  const [hovered, setHovered] = useState(false);

  const classes = getStyles(styles, ['.icon-link']);
  const textClasses = getStyles(styles, ['.icon-link --text']);

  const color = StyleSheet.value(
    hovered ? 'link-hover-color' : 'link-color',
  ) as string;

  const contextValue = useMemo(
    () => ({ active: hover && hovered, color }),
    [hover, hovered, color],
  );

  return (
    <Pressable
      {...elementProps}
      ref={ref}
      role={role}
      onHoverIn={(event) => {
        setHovered(true);
        onHoverIn?.(event);
      }}
      onHoverOut={(event) => {
        setHovered(false);
        onHoverOut?.(event);
      }}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      <IconLinkContext.Provider value={contextValue}>
        {children}
      </IconLinkContext.Provider>
    </Pressable>
  );
}

export default Object.assign(IconLink, {
  Icon: IconLinkIcon,
});
