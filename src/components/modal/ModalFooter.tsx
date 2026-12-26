import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import View, { ViewProps, ViewRef } from '../View';
import css from '../../style/css';
import { getStyles, each } from '../../utils';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import useForcedContext from '../../hooks/useForcedContext';
import ModalContext from './ModalContext';
import getFullscreenName, { getBreakpointName } from './getFullscreenName';

export interface ModalFooterProps extends ViewProps {}

const styles = StyleSheet.create({
  '.modal-footer': css`
    display: flex;
    flex-direction: row; // added for bootstrap-rn
    flex-shrink: 0;
    flex-wrap: wrap;
    align-items: center; // vertically center
    justify-content: flex-end; // Right align buttons with flex property because text-align doesn't work on flex items
    // Bootstrap uses margins for the space between the elements.
    gap: $modal-footer-margin-between;
    padding: $modal-inner-padding;
    background-color: $modal-footer-bg;
    border-top-width: $modal-footer-border-width;
    border-style: solid;
    border-color: $modal-footer-border-color;
    border-bottom-start-radius: $modal-content-inner-border-radius;
    border-bottom-end-radius: $modal-content-inner-border-radius;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`${getBreakpointName(breakpoint)} .modal-footer`]: css`
      @include media-breakpoint-down(${breakpoint}) {
        border-bottom-start-radius: 0;
        border-bottom-end-radius: 0;
      }
    `,
  })),
});

function ModalFooter(props: ModalFooterProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, ...elementProps } = props;

  const { fullscreen } = useForcedContext(ModalContext);

  const fullscreenName = getFullscreenName(fullscreen);

  const classes = getStyles(styles, [
    '.modal-footer',
    fullscreenName && `${fullscreenName} .modal-footer`,
  ]);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      {children}
    </View>
  );
}

export default ModalFooter;
