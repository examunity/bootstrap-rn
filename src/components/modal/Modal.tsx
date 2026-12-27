import React, { useRef } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import StyleSheet from '../../style/StyleSheet';
import { concatRefs, each, getStyles } from '../../utils';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import css from '../../style/css';
import type { ScrollViewRef, ScrollViewProps } from '../ScrollView';
import View, { ViewRef } from '../View';
import AnimatedScrollView from '../helpers/AnimatedScrollView';
import AnimatedView from '../helpers/AnimatedView';
import Dialog from '../helpers/Dialog';
import BackdropHandler from '../helpers/BackdropHandler';
import transformProperty from '../../style/transform/properties/transform';
import useFade from '../../hooks/useFade';
import useTransition, { type HiddenStyle } from '../../hooks/useTransition';
import useModal from './useModal';
import ModalContext, { ModalFullscreen } from './ModalContext';
import getFullscreenName, { getBreakpointName } from './getFullscreenName';
import ModalHeader from './ModalHeader';
import ModalTitle from './ModalTitle';
import ModalBody from './ModalBody';
import ModalFooter from './ModalFooter';
import { ExtendedTextStyle, ExtendedViewStyle, StyleProp } from '../../types';

export interface ModalProps extends ScrollViewProps {
  visible: boolean;
  size?: 'sm' | 'lg' | 'xl' | 'xxl';
  // Covers the whole window, optionally only below a breakpoint.
  fullscreen?: ModalFullscreen;
  backdrop?: boolean | 'static';
  scrollable?: boolean;
  centered?: boolean;
  onClose?: () => void;
  dialogStyle?: StyleProp<ExtendedViewStyle>;
  contentStyle?: StyleProp<ExtendedViewStyle>;
  dialogTextStyle?: StyleProp<ExtendedTextStyle>;
  contentTextStyle?: StyleProp<ExtendedTextStyle>;
}

type JustifyContentValue =
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly';

const styles = StyleSheet.create({
  '.modal': css`
    position: absolute; // added for bootstrap-rn
    @include platform(web) {
      position: fixed;
    }
    top: 0;
    left: 0;
    bottom: 0; // added for bootstrap-rn
    right: 0; // added for bootstrap-rn
    // z-index: $zindex-modal;
    // display: none;
    // width: 100%;
    // height: 100%;
    // overflow-x: hidden;
    // overflow-y: auto;
    // Prevent Chrome on Windows from adding a focus outline. For details, see
    // https://github.com/twbs/bootstrap/pull/10951.
    @include platform(web) {
      outline-style: none; // outline: 0;
    }
    // We deliberately don't use "-webkit-overflow-scrolling: touch;" due to a
    // gnarly iOS Safari bug: https://bugs.webkit.org/show_bug.cgi?id=158342
    // See also https://github.com/twbs/bootstrap/issues/17695
  `,
  '.modal-dialog': css`
    position: relative;
    width: auto;
    margin: $modal-dialog-margin;
    // allow clicks to pass through for custom click handling to close modal
    pointer-events: auto; // pointer-events: none;

    @include media-breakpoint-up(sm) {
      width: 100%; // added for bootstrap-rn
      max-width: $modal-md;
      margin: $modal-dialog-margin-y-sm-up auto;
    }
  `,
  '.modal.fade .modal-dialog': css`
    @include transition($modal-transition);
    // transform: $modal-fade-transform;
  `,
  '.modal-dialog-scrollable': css`
    flex-shrink: 1; // added for bootstrap-rn
    // height: calc(100% - var(--#{$prefix}modal-margin) * 2);
  `,
  '.modal-dialog-scrollable .modal-content': css`
    max-height: 100%;
    overflow: hidden;
  `,
  '.modal-dialog-centered': css`
    display: flex;
    // align-items: center;
    // min-height: calc(100% - var(--#{$prefix}modal-margin) * 2);
  `,
  '.modal-content': css`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%; // Ensure ".modal-content" extends the full width of the parent ".modal-dialog"
    // counteract the pointer-events: none; in the .modal-dialog
    pointer-events: auto;
    background-color: $modal-content-bg;
    // background-clip: padding-box;
    border: $modal-content-border-width solid $modal-content-border-color;
    border-radius: $modal-content-border-radius;
    // @include box-shadow($modal-content-box-shadow-xs);
    // Remove focus outline from opened modal
    @include platform(web) {
      outline-style: none; // outline: 0;
    }

    @include media-breakpoint-up(sm) {
      // @include box-shadow($modal-content-box-shadow-sm-up);
    }
  `,
  '.modal-content --text': css`
    color: $modal-content-color;
  `,
  '.modal-backdrop': css`
    position: absolute; // added for bootstrap-rn
    @include platform(web) {
      position: fixed;
    }
    top: 0;
    left: 0;
    bottom: 0; // added for bootstrap-rn
    right: 0; // added for bootstrap-rn
    // z-index: $zindex-modal-backdrop;
    // width: 100vw;
    // height: 100vh;
    background-color: $modal-backdrop-bg;
    opacity: $modal-backdrop-opacity;
  `,
  '.modal-sm': css`
    @include media-breakpoint-up(sm) {
      max-width: $modal-sm;
    }
  `,
  '.modal-lg': css`
    @include media-breakpoint-up(lg) {
      max-width: $modal-lg;
    }
  `,
  '.modal-xl': css`
    @include media-breakpoint-up(lg) {
      max-width: $modal-lg;
    }
    @include media-breakpoint-up(xl) {
      max-width: $modal-xl;
    }
  `,
  '.modal-xxl': css`
    @include media-breakpoint-up(lg) {
      max-width: $modal-lg;
    }
    @include media-breakpoint-up(xl) {
      max-width: $modal-xl;
    }
    @include media-breakpoint-up(xxl) {
      max-width: $modal-xxl;
    }
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [getBreakpointName(breakpoint)]: css`
      @include media-breakpoint-down(${breakpoint}) {
        flex-grow: 1; // height: 100%;
        width: 100%; // 100vw;
        max-width: 100%; // none;
        margin: 0;
      }
    `,
    [`${getBreakpointName(breakpoint)} .modal-content`]: css`
      @include media-breakpoint-down(${breakpoint}) {
        flex-grow: 1; // height: 100%;
        border-width: 0;
        border-radius: 0;
      }
    `,
  })),
});

const closingStyle = { pointerEvents: 'none' } as const;

// Position of the dialog, from which it moves to its place.
const getHiddenStyle = (): HiddenStyle => {
  const value = String(StyleSheet.value('modal-fade-transform'));

  return value.includes('(') ? (transformProperty(value) as HiddenStyle) : {};
};

function Modal(
  props: ModalProps & React.RefAttributes<ViewRef | ScrollViewRef>,
) {
  const {
    ref,
    children,
    visible,
    size,
    fullscreen = false,
    backdrop = true,
    scrollable = false,
    centered = false,
    onClose: handleClose,
    style,
    contentContainerStyle,
    dialogStyle,
    contentStyle,
    textStyle,
    dialogTextStyle,
    contentTextStyle,
    ...elementProps
  } = props;

  const modalRef = useRef<ViewRef>(null);

  const insets = useSafeAreaInsets();

  const modal = useModal(scrollable, fullscreen);

  const fullscreenName = getFullscreenName(fullscreen);

  const backdropClasses = getStyles(styles, ['.modal-backdrop']);
  const classes = getStyles(styles, ['.modal']);
  const dialogClasses = getStyles(styles, [
    '.modal-dialog',
    '.modal.fade .modal-dialog',
    size === 'sm' && '.modal-sm',
    size === 'lg' && '.modal-lg',
    size === 'xl' && '.modal-xl',
    size === 'xxl' && '.modal-xxl',
    scrollable && '.modal-dialog-scrollable',
    centered && '.modal-dialog-centered',
    fullscreenName,
  ]);
  const contentClasses = getStyles(styles, [
    '.modal-content',
    scrollable && '.modal-dialog-scrollable .modal-content',
    fullscreenName && `${fullscreenName} .modal-content`,
  ]);
  const contentTextClasses = getStyles(styles, ['.modal-content --text']);

  // If scrollable we use a ScrollView in ModalBody, so we can use a View here.
  const FlexView = scrollable ? AnimatedView : AnimatedScrollView;

  const centeredStyle = centered && {
    justifyContent: 'center' as JustifyContentValue,
  };

  const fade = useFade(visible);
  const backdropFade = useFade(
    visible,
    StyleSheet.value('modal-backdrop-opacity'),
  );
  const slide = useTransition(visible, {
    transition: StyleSheet.value('modal-transition'),
    property: 'transform',
  });

  if (!fade.mounted) {
    return null;
  }

  // Content that is still closing can't be used anymore.
  const contentClosingStyle = !visible && closingStyle;
  const handleVisibleClose = visible ? handleClose : undefined;

  return (
    <Dialog
      id={modal.identifier}
      dialogRef={modalRef}
      backgroundRef={modalRef}
      onClose={handleVisibleClose}
      backdrop={backdrop}
      backdropElement={
        <AnimatedView style={[backdropClasses, backdropFade.style]} />
      }
    >
      <FlexView
        {...elementProps}
        ref={concatRefs(ref, modalRef)}
        role="dialog"
        aria-modal
        aria-labelledby={`${modal.identifier}-title`}
        tabIndex={-1}
        style={[
          classes,
          insets,
          scrollable && centeredStyle,
          style,
          fade.style,
          contentClosingStyle,
        ]}
        textStyle={textStyle}
        contentContainerStyle={
          scrollable
            ? undefined
            : [{ flexGrow: 1 }, centeredStyle, contentContainerStyle]
        }
      >
        <BackdropHandler onClose={handleVisibleClose} backdrop={backdrop} />
        <AnimatedView
          style={[
            dialogClasses,
            dialogStyle,
            slide.getStyle(getHiddenStyle()),
            contentClosingStyle,
          ]}
          textStyle={dialogTextStyle}
        >
          <View
            style={[contentClasses, contentStyle, contentClosingStyle]}
            textStyle={[contentTextClasses, contentTextStyle]}
          >
            <ModalContext.Provider value={modal}>
              {children}
            </ModalContext.Provider>
          </View>
        </AnimatedView>
      </FlexView>
    </Dialog>
  );
}

export default Object.assign(Modal, {
  Context: ModalContext,
  Header: ModalHeader,
  Title: ModalTitle,
  Body: ModalBody,
  Footer: ModalFooter,
});
