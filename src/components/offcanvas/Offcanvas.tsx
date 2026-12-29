import React, { useCallback, useContext, useRef, useState } from 'react';
import { Dimensions, Platform } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import Dialog from '../helpers/Dialog';
import View, { ViewProps, ViewRef } from '../View';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import { infix, next } from '../../theme/breakpoints';
import { getStyles, each, concatRefs } from '../../utils';
import useFade from '../../hooks/useFade';
import useTransition from '../../hooks/useTransition';
import useForcedContext from '../../hooks/useForcedContext';
import ViewportContext from '../../ViewportContext';
import Breakpoint from '../Breakpoint';
import NavbarContext from '../navbar/NavbarContext';
import AnimatedView from '../helpers/AnimatedView';
import BackdropHandler from '../helpers/BackdropHandler';
import useOffcanvas from './useOffcanvas';
import OffcanvasContext, { OffcanvasExpand } from './OffcanvasContext';
import OffcanvasHeader from './OffcanvasHeader';
import OffcanvasTitle from './OffcanvasTitle';
import OffcanvasBody from './OffcanvasBody';

export interface OffcanvasProps extends ViewProps {
  visible?: boolean;
  placement?: 'top' | 'bottom' | 'start' | 'end';
  backdrop?: boolean | 'static';
  scroll?: boolean;
  // Shows the content outside of the offcanvas from a breakpoint on. Inside of
  // a navbar the breakpoint of the navbar is used.
  expand?: OffcanvasExpand;
  onClose?: () => void;
}

const styles = StyleSheet.create({
  '.offcanvas': css`
    position: absolute; // added for bootstrap-rn
    @include platform(web) {
      position: fixed;
    }
    // bottom: 0;
    // z-index: $zindex-offcanvas;
    display: flex;
    flex-direction: column;
    max-width: 100%;
    // visibility: hidden;
    background-color: $offcanvas-bg-color;
    // background-clip: padding-box;
    @include platform(web) {
      outline-style: none; // outline: 0;
    }
    // @include box-shadow($offcanvas-box-shadow);
    @include transition(transform $offcanvas-transition-duration ease-in-out);
  `,
  '.offcanvas --text': css`
    color: $offcanvas-color;
  `,
  '.offcanvas-backdrop': css`
    position: absolute; // added for bootstrap-rn
    @include platform(web) {
      position: fixed;
    }
    top: 0;
    left: 0;
    bottom: 0; // added for bootstrap-rn
    right: 0; // added for bootstrap-rn
    // z-index: $zindex-offcanvas-backdrop;
    // width: 100vw;
    // height: 100vh;
    background-color: $offcanvas-backdrop-bg;
    opacity: $offcanvas-backdrop-opacity;
  `,
  '.offcanvas-start': css`
    top: 0;
    bottom: 0; // added for bootstrap-rn
    left: 0;
    width: $offcanvas-horizontal-width;
    border-right-width: $offcanvas-border-width;
    border-style: solid;
    border-color: $offcanvas-border-color;
    // transform: translateX(-100%);
  `,
  '.offcanvas-end': css`
    top: 0;
    bottom: 0; // added for bootstrap-rn
    right: 0;
    width: $offcanvas-horizontal-width;
    border-left-width: $offcanvas-border-width;
    border-style: solid;
    border-color: $offcanvas-border-color;
    // transform: translateX(100%);
  `,
  '.offcanvas-top': css`
    top: 0;
    right: 0;
    left: 0;
    height: $offcanvas-vertical-height;
    max-height: 100%;
    border-bottom-width: $offcanvas-border-width;
    border-style: solid;
    border-color: $offcanvas-border-color;
    // transform: translateY(-100%);
  `,
  '.offcanvas-bottom': css`
    bottom: 0; // added for bootstrap-rn
    right: 0;
    left: 0;
    height: $offcanvas-vertical-height;
    max-height: 100%;
    width: 100%;
    border-top-width: $offcanvas-border-width;
    border-style: solid;
    border-color: $offcanvas-border-color;
    // transform: translateY(100%);
  `,
  '.offcanvas-dialog': css`
    max-width: 100%; // added for bootstrap-rn
    max-height: 100%; // added for bootstrap-rn
  `,
  '.offcanvas-dialog-start': css``,
  '.offcanvas-dialog-end': css``,
  '.offcanvas-dialog-top': css``,
  '.offcanvas-dialog-bottom': css``,
  // Navbar styles
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`.navbar-expand${infix(next(breakpoint))} .offcanvas`]: css`
      @include media-breakpoint-up(${next(breakpoint)}) {
        position: relative; // inherit;
        bottom: 0;
        // z-index: auto;
        flex-grow: 1;
        // visibility: visible !important; // stylelint-disable-line declaration-no-important
        background-color: transparent;
        border-right-width: 0;
        border-left-width: 0;
        // @include box-shadow(none);
        @include transition(none);
        // transform: none;
      }
    `,
  })),
});

const closingStyle = { pointerEvents: 'none' } as const;

const isVertical = (placement: string) =>
  placement === 'top' || placement === 'bottom';

// Position outside of the window, from which the offcanvas moves to its place.
const getHiddenStyle = (placement: string, distance: number | string) => {
  const isNegative = placement === 'start' || placement === 'top';
  const value =
    typeof distance === 'string'
      ? `${isNegative ? '-' : ''}${distance}`
      : distance * (isNegative ? -1 : 1);

  return {
    transform: isVertical(placement)
      ? [{ translateY: value }]
      : [{ translateX: value }],
  };
};

function Offcanvas(props: OffcanvasProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    visible: controlledVisible,
    placement = 'top',
    backdrop = true,
    scroll = false,
    expand,
    onClose,
    style,
    textStyle,
    ...elementProps
  } = props;

  const { onLayout: handleLayout } = elementProps;

  const { viewport, media } = useForcedContext(ViewportContext);
  const navbar = useContext(NavbarContext);

  const isControlled = controlledVisible !== undefined;
  const visible = controlledVisible ?? navbar?.expanded ?? false;

  // The dialog gets the focus again if the function changes.
  const handleClose = useCallback(() => {
    onClose?.();

    if (!isControlled) {
      navbar?.setExpanded(false);
    }
  }, [onClose, isControlled, navbar]);

  const offcanvasRef = useRef<ViewRef>(null);
  const backdropRef = useRef<ViewRef>(null);

  const insets = useSafeAreaInsets();

  const offcanvas = useOffcanvas(navbar ? undefined : expand);

  // Width or height, only needed on native.
  const [size, setSize] = useState<number | null>(null);

  const slide = useTransition(visible, {
    transition: `transform ${StyleSheet.value('offcanvas-transition-duration')} ease-in-out`,
    property: 'transform',
    ready: size !== null,
  });
  const backdropFade = useFade(
    visible,
    StyleSheet.value('offcanvas-backdrop-opacity'),
  );

  const backdropClasses = getStyles(styles, ['.offcanvas-backdrop']);
  const classes = getStyles(styles, [
    '.offcanvas',
    `.offcanvas-${placement}`,
    navbar &&
      navbar.expand &&
      `.navbar-expand${
        navbar.expand === true ? '' : `-${navbar.expand}`
      } .offcanvas`,
  ]);
  /* const dialogClasses = getStyles(styles, [
    '.offcanvas-dialog',
    `.offcanvas-dialog-${placement}`,
  ]); */
  const textClasses = getStyles(styles, ['.offcanvas --text']);

  const navbarElement = navbar?.expand && (
    <View
      {...elementProps}
      ref={ref}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      <OffcanvasContext.Provider value={offcanvas}>
        {children}
      </OffcanvasContext.Provider>
    </View>
  );

  if (!navbar && expand) {
    const expandedElement = (
      <View {...elementProps} ref={ref} style={style} textStyle={textStyle}>
        <OffcanvasContext.Provider value={offcanvas}>
          {children}
        </OffcanvasContext.Provider>
      </View>
    );

    if (Platform.OS !== 'web') {
      if (media.up(expand)) {
        return expandedElement;
      }
    } else if (viewport === null || !slide.mounted || media.up(expand)) {
      // See the expanded navbar below.
      return <Breakpoint up={expand}>{expandedElement}</Breakpoint>;
    }
  }

  // Render children without modal for expanded navbar.
  if (navbar?.expand === true) {
    return navbarElement;
  }

  if (navbar?.expand) {
    if (Platform.OS !== 'web') {
      if (media.up(navbar.expand)) {
        return navbarElement;
      }
    } else if (
      // On web css media queries decide whether the navbar is expanded,
      // because the viewport is unknown before mounting (server-side
      // rendering). This also keeps the element tree the same after mounting.
      // Only a visible offcanvas of a collapsed navbar is rendered as dialog.
      viewport === null ||
      !slide.mounted ||
      media.up(navbar.expand)
    ) {
      return <Breakpoint up={navbar.expand}>{navbarElement}</Breakpoint>;
    }
  }

  if (!slide.mounted) {
    return null;
  }

  const handleVisibleClose = visible ? handleClose : undefined;

  const getDistance = () => {
    // The native driver doesn't support percentages.
    if (Platform.OS === 'web') {
      return '100%';
    }

    const window = Dimensions.get('window');
    const inset = { top: 'top', bottom: 'bottom', start: 'left', end: 'right' }[
      placement
    ] as keyof typeof insets;

    return (
      (size ?? (isVertical(placement) ? window.height : window.width)) +
      insets[inset]
    );
  };

  return (
    <Dialog
      id={offcanvas.identifier}
      dialogRef={offcanvasRef}
      backgroundRef={backdropRef}
      onClose={handleVisibleClose}
      backdrop={backdrop}
      backdropElement={
        <AnimatedView
          ref={backdropRef}
          style={[backdropClasses, insets, backdropFade.style]}
        />
      }
      scroll={scroll}
    >
      <BackdropHandler onClose={handleVisibleClose} backdrop={backdrop} />
      <AnimatedView
        {...elementProps}
        onLayout={
          Platform.OS === 'web'
            ? handleLayout
            : (event: LayoutChangeEvent) => {
                const { width, height } = event.nativeEvent.layout;
                setSize(isVertical(placement) ? height : width);
                handleLayout?.(event);
              }
        }
        ref={concatRefs(ref, offcanvasRef)}
        role="dialog"
        aria-modal
        aria-labelledby={`${offcanvas.identifier}-title`}
        tabIndex={-1}
        style={[
          classes,
          {
            marginTop: insets.top,
            marginBottom: insets.bottom,
            marginRight: insets.right,
            marginLeft: insets.left,
          },
          style,
          slide.getStyle(getHiddenStyle(placement, getDistance())),
          !visible && closingStyle,
        ]}
        textStyle={[textClasses, textStyle]}
      >
        {/* The portal doesn't keep the context of the navbar on native. */}
        <NavbarContext.Provider value={navbar}>
          <OffcanvasContext.Provider value={offcanvas}>
            {children}
          </OffcanvasContext.Provider>
        </NavbarContext.Provider>
      </AnimatedView>
    </Dialog>
  );
}

export default Object.assign(Offcanvas, {
  Context: OffcanvasContext,
  Header: OffcanvasHeader,
  Title: OffcanvasTitle,
  Body: OffcanvasBody,
});
