import React from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import ScrollView from '../ScrollView';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import { infix, next } from '../../theme/breakpoints';
import { getStyles, each } from '../../utils';
import type { NavbarExpand } from '../navbar/NavbarContext';

type NavScrollProps = {
  children: React.ReactNode;
  expand?: NavbarExpand;
};

const SCROLL_HEIGHT = 0.75;

const styles = StyleSheet.create({
  '.navbar-nav-scroll': css`
    flex-grow: 0; // added for bootstrap-rn
    @include platform(web) {
      max-height: 75vh;
    }
    // overflow-y: auto;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`.navbar-expand${infix(next(breakpoint))} .navbar-nav-scroll`]: css`
      @include media-breakpoint-up(${next(breakpoint)}) {
        overflow: visible;
      }
    `,
  })),
});

// Limits the height of the nav in a collapsed navbar.
function NavScroll(props: NavScrollProps) {
  const { children, expand } = props;

  const { height } = useWindowDimensions();

  const classes = getStyles(styles, [
    '.navbar-nav-scroll',
    expand &&
      `.navbar-expand${
        expand === true ? '' : infix(expand)
      } .navbar-nav-scroll`,
  ]);

  return (
    <ScrollView
      style={[
        classes,
        // React Native has no vh unit.
        Platform.OS !== 'web' && { maxHeight: height * SCROLL_HEIGHT },
      ]}
    >
      {children}
    </ScrollView>
  );
}

export default NavScroll;
