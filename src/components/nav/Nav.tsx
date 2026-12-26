import React, { useContext, useMemo } from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import { infix, next } from '../../theme/breakpoints';
import { getStyles, each } from '../../utils';
import NavbarContext, { NavbarContextProps } from '../navbar/NavbarContext';
import NavContext, { NavVariant } from './NavContext';
import NavLink from './NavLink';
import NavScroll from './NavScroll';
import CardHeaderContext from '../card/CardHeaderContext';
import TabContext, { TabContextProps } from './TabContext';

export interface NavProps extends ViewProps {
  variant?: NavVariant;
  // Links fill the available space, proportionally (fill) or with equal widths
  // (justified).
  fill?: boolean;
  justified?: boolean;
  // Limits the height of the nav inside of a collapsed navbar.
  scrollable?: boolean;
}

const styles = StyleSheet.create({
  '.nav': css`
    display: flex;
    flex-direction: row; // added for bootstrap-rn
    // flex-wrap: wrap; // bootstrap-rn: width will shrink on native with "flex-direction: column;"
    padding-left: 0;
    margin-bottom: 0;
    // list-style: none;
  `,
  '.nav-tabs': css`
    border-bottom-width: $nav-tabs-border-width;
    border-style: solid;
    border-color: $nav-tabs-border-color;
  `,
  '.nav-underline': css`
    gap: $nav-underline-gap;
  `,
  // Card styles
  '.card-header-tabs': css`
    margin-right: -0.5 * $card-cap-padding-x;
    margin-bottom: -$card-cap-padding-y;
    margin-left: -0.5 * $card-cap-padding-x;
    border-bottom-width: 0;
  `,
  '.card-header-pills': css`
    margin-right: -0.5 * $card-cap-padding-x;
    margin-left: -0.5 * $card-cap-padding-x;
  `,
  // Navbar styles
  '.navbar-nav': css`
    display: flex;
    flex-direction: column; // cannot use "inherit" to get the ".navbar"s value
    padding-left: 0;
    margin-bottom: 0;
    // list-style: none;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`.navbar-expand${infix(next(breakpoint))} .navbar-nav`]: css`
      @include media-breakpoint-up(${next(breakpoint)}) {
        flex-direction: row;
      }
    `,
  })),
});

const getRole = (
  tabbable: TabContextProps | null,
  navbar: NavbarContextProps | null,
) => {
  if (tabbable) {
    return 'tablist';
  }

  if (Platform.OS === 'web' && !navbar) {
    return 'navigation';
  }

  return undefined;
};

function Nav(props: NavProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    variant,
    fill = false,
    justified = false,
    scrollable = false,
    style,
    ...elementProps
  } = props;

  const navbar = useContext(NavbarContext);
  const tabbable = useContext(TabContext);
  const cardHeader = useContext(CardHeaderContext);

  const classes = getStyles(styles, [
    !navbar && '.nav',
    variant === 'tabs' && '.nav-tabs',
    variant === 'underline' && '.nav-underline',
    // Card styles
    cardHeader && variant === 'tabs' && '.card-header-tabs',
    cardHeader && variant === 'pills' && '.card-header-pills',
    // Navbar styles
    navbar && '.navbar-nav',
    navbar &&
      navbar.expand &&
      `.navbar-expand${
        navbar.expand === true ? '' : `-${navbar.expand}`
      } .navbar-nav`,
  ]);

  const contextValue = useMemo(
    () => ({
      variant,
      fill,
      justified,
      cardHeader,
    }),
    [variant, fill, justified, cardHeader],
  );

  const element = (
    <View
      {...elementProps}
      ref={ref}
      role={getRole(tabbable, navbar)}
      style={[classes, style]}
    >
      <NavContext.Provider value={contextValue}>{children}</NavContext.Provider>
    </View>
  );

  if (scrollable && navbar) {
    return <NavScroll expand={navbar.expand}>{element}</NavScroll>;
  }

  return element;
}

export default Object.assign(Nav, {
  Context: NavContext,
  Link: NavLink,
});
