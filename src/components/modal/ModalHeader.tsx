import React from 'react';
import StyleSheet from '../../style/StyleSheet';
import View, { ViewProps, ViewRef } from '../View';
import css from '../../style/css';
import { getStyles, each } from '../../utils';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import useForcedContext from '../../hooks/useForcedContext';
import ModalContext from './ModalContext';
import getFullscreenName, { getBreakpointName } from './getFullscreenName';

export interface ModalHeaderProps extends ViewProps {}

const styles = StyleSheet.create({
  '.modal-header': css`
    display: flex;
    flex-direction: row; // added for bootstrap-rn
    flex-shrink: 0;
    align-items: center;
    padding: $modal-header-padding;
    border-bottom-width: $modal-header-border-width;
    border-style: solid;
    border-color: $modal-header-border-color;
    border-top-left-radius: $modal-content-inner-border-radius;
    border-top-right-radius: $modal-content-inner-border-radius;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`${getBreakpointName(breakpoint)} .modal-header`]: css`
      @include media-breakpoint-down(${breakpoint}) {
        border-top-left-radius: 0;
        border-top-right-radius: 0;
      }
    `,
  })),
});

function ModalHeader(props: ModalHeaderProps & React.RefAttributes<ViewRef>) {
  const { ref, children, style, ...elementProps } = props;

  const { fullscreen } = useForcedContext(ModalContext);

  const fullscreenName = getFullscreenName(fullscreen);

  const classes = getStyles(styles, [
    '.modal-header',
    fullscreenName && `${fullscreenName} .modal-header`,
  ]);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      {children}
    </View>
  );
}

export default ModalHeader;
