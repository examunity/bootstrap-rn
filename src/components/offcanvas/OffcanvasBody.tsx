import React, { useContext } from 'react';
import css from '../../style/css';
import StyleSheet from '../../style/StyleSheet';
import ScrollView, { ScrollViewProps, ScrollViewRef } from '../ScrollView';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import { infix, next } from '../../theme/breakpoints';
import { getStyles, each } from '../../utils';
import NavbarContext from '../navbar/NavbarContext';
import OffcanvasContext from './OffcanvasContext';
import type { ExtendedViewStyle, StyleProp } from '../../types';

export interface OffcanvasBodyProps extends ScrollViewProps {
  contentContainerStyle?: StyleProp<ExtendedViewStyle>;
}

const styles = StyleSheet.create({
  '.offcanvas-body': css`
    // flex-grow: 1;
    padding: $offcanvas-padding-y $offcanvas-padding-x;
    // overflow-y: auto;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) =>
    breakpoint === 'xs'
      ? {}
      : {
          [`.offcanvas${infix(breakpoint)} .offcanvas-body`]: css`
            @include media-breakpoint-up(${breakpoint}) {
              display: flex;
              flex-direction: row; // added for bootstrap-rn
              flex-grow: 0;
              padding: 0;
              // overflow-y: visible;
            }
          `,
        },
  ),
  // Navbar styles
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`.navbar-expand${infix(next(breakpoint))} .offcanvas-body`]: css`
      @include media-breakpoint-up(${next(breakpoint)}) {
        display: flex;
        flex-direction: row; // added for bootstrap-rn
        flex-grow: 0;
        padding: 0;
        // overflow-y: visible;
      }
    `,
  })),
});

function OffcanvasBody(
  props: OffcanvasBodyProps & React.RefAttributes<ScrollViewRef>,
) {
  const { ref, children, style, contentContainerStyle, ...elementProps } =
    props;

  const navbar = useContext(NavbarContext);
  const offcanvas = useContext(OffcanvasContext);

  const contentContainerClasses = getStyles(styles, [
    '.offcanvas-body',
    offcanvas?.expand && `.offcanvas${infix(offcanvas.expand)} .offcanvas-body`,
    navbar &&
      navbar.expand &&
      `.navbar-expand${
        navbar.expand === true ? '' : `-${navbar.expand}`
      } .offcanvas-body`,
  ]);

  return (
    <ScrollView
      {...elementProps}
      ref={ref}
      style={style}
      contentContainerStyle={[contentContainerClasses, contentContainerStyle]}
    >
      {children}
    </ScrollView>
  );
}

export default OffcanvasBody;
