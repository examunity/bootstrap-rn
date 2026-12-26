import React, { useContext } from 'react';
import css from '../../style/css';
import StyleSheet from '../../style/StyleSheet';
import View, { ViewProps, ViewRef } from '../View';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import { infix, next } from '../../theme/breakpoints';
import { getStyles, each } from '../../utils';
import NavbarContext from '../navbar/NavbarContext';
import OffcanvasContext from './OffcanvasContext';

export interface OffcanvasHeaderProps extends ViewProps {}

const styles = StyleSheet.create({
  '.offcanvas-header': css`
    display: flex;
    flex-direction: row; // added for bootstrap-rn
    align-items: center;
    padding: $offcanvas-padding-y $offcanvas-padding-x;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) =>
    breakpoint === 'xs'
      ? {}
      : {
          [`.offcanvas${infix(breakpoint)} .offcanvas-header`]: css`
            @include media-breakpoint-up(${breakpoint}) {
              display: none;
            }
          `,
        },
  ),
  // Navbar styles
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`.navbar-expand${infix(next(breakpoint))} .offcanvas-header`]: css`
      @include media-breakpoint-up(${next(breakpoint)}) {
        display: none;
      }
    `,
  })),
});

function OffcanvasHeader(
  props: OffcanvasHeaderProps & React.RefAttributes<ViewRef>,
) {
  const { ref, children, style, ...elementProps } = props;

  const navbar = useContext(NavbarContext);
  const offcanvas = useContext(OffcanvasContext);

  const classes = getStyles(styles, [
    '.offcanvas-header',
    offcanvas?.expand &&
      `.offcanvas${infix(offcanvas.expand)} .offcanvas-header`,
    navbar &&
      navbar.expand &&
      `.navbar-expand${
        navbar.expand === true ? '' : `-${navbar.expand}`
      } .offcanvas-header`,
  ]);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      {children}
    </View>
  );
}

export default OffcanvasHeader;
