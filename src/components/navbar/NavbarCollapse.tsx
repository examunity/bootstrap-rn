import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import CollapseView from '../helpers/CollapseView';
import useForcedContext from '../../hooks/useForcedContext';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import { infix, next } from '../../theme/breakpoints';
import { getStyles, each } from '../../utils';
import useMedia from '../../hooks/useMedia';
import { getUncheckedMedia } from '../../style/media';
import Breakpoint from '../Breakpoint';
import Context from '../../Context';
import NavbarContext from './NavbarContext';

export interface NavbarCollapseProps extends ViewProps {}

const styles = StyleSheet.create({
  '.navbar-collapse': css`
    flex-basis: 100%;
    flex-grow: 1;
    // For always expanded or extra full navbars, ensure content aligns itself
    // properly vertically. Can be easily overridden with flex utilities.
    // align-items: center;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`.navbar-expand${infix(next(breakpoint))} .navbar-collapse`]: css`
      @include media-breakpoint-up(${next(breakpoint)}) {
        flex-direction: row; // added for bootstrap-rn
        display: flex;
        flex-basis: auto;
        align-items: center; // added for bootstrap-rn
      }
    `,
  })),
});

function NavbarCollapse(
  props: NavbarCollapseProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, style, ...elementProps } = props;

  const { expand, expanded = false } = useForcedContext(NavbarContext);
  const { getViewport } = useForcedContext(Context);
  const media = useMedia();

  const classes = getStyles(styles, [
    '.navbar-collapse',
    expand &&
      `.navbar-expand${expand === true ? '' : `-${expand}`} .navbar-collapse`,
  ]);

  const element = (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      {children}
    </View>
  );

  if (expand === true) {
    return element;
  }

  const isWeb = Platform.OS === 'web';

  // The viewport is unknown on web before mounting.
  const isExpandedByViewport =
    !!expand &&
    (!isWeb || getViewport() !== null) &&
    getUncheckedMedia(media).up(expand);

  if (!isWeb && isExpandedByViewport) {
    return element;
  }

  // On web css media queries decide whether it is expanded, because the
  // viewport is unknown before mounting (server-side rendering). This also
  // keeps the element tree the same after mounting.
  const fallback =
    isWeb && expand ? <Breakpoint up={expand}>{element}</Breakpoint> : null;

  return (
    <CollapseView
      {...elementProps}
      ref={ref}
      visible={expanded}
      animated={!isExpandedByViewport}
      wrapperStyle={classes}
      style={style}
      fallback={fallback}
    >
      {children}
    </CollapseView>
  );
}

export default NavbarCollapse;
