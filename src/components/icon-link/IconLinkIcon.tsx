import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { normalizeNumber } from '../../style/math';
import { getStyles } from '../../utils';
import useForcedContext from '../../hooks/useForcedContext';
import IconLinkContext from './IconLinkContext';

type IconProps = { size: number; color: string };

export interface IconLinkIconProps extends Omit<ViewProps, 'children'> {
  // An icon or a function that returns it with the size and color of the link.
  children: React.ReactNode | ((props: IconProps) => React.ReactNode);
}

const styles = StyleSheet.create({
  '.icon-link > .bi': css`
    flex-shrink: 0;
    width: $icon-link-icon-size;
    height: $icon-link-icon-size;
    // fill: currentcolor;
    // @include transition($icon-link-icon-transition);
  `,
  '.icon-link-hover:hover > .bi': css`
    transform: $icon-link-icon-transform;
  `,
});

function IconLinkIcon(props: IconLinkIconProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, ...elementProps } = props;

  const { active, color } = useForcedContext(IconLinkContext);

  const classes = getStyles(styles, [
    '.icon-link > .bi',
    active && '.icon-link-hover:hover > .bi',
  ]);

  const size = normalizeNumber(StyleSheet.value('icon-link-icon-size'));

  return (
    <View {...elementProps} ref={ref} aria-hidden style={[classes, style]}>
      {typeof children === 'function' ? children({ size, color }) : children}
    </View>
  );
}

export default IconLinkIcon;
