import React from 'react';
import css from '../../style/css';
import { getStyles, each } from '../../utils';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import useForcedContext from '../../hooks/useForcedContext';
import StyleSheet from '../../style/StyleSheet';
import View, { ViewRef } from '../View';
import ScrollView, { ScrollViewRef, ScrollViewProps } from '../ScrollView';
import ModalContext from './ModalContext';
import getFullscreenName, { getBreakpointName } from './getFullscreenName';

export interface ModalBodyProps extends ScrollViewProps {}

const styles = StyleSheet.create({
  '.modal-body': css`
    position: relative;
    // Enable "flex-grow: 1" so that the body take up as much space as possible
    // when there should be a fixed height on ".modal-dialog".
    // Note from bootstrap-rn: Centered modals do not work with this style, but
    // everything just works fine without this style.
    // flex: 1 1 auto;
    padding: $modal-inner-padding;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`${getBreakpointName(breakpoint)} .modal-body`]: css`
      @include media-breakpoint-down(${breakpoint}) {
        flex-grow: 1; // added for bootstrap-rn
      }
    `,
  })),
});

function ModalBody(
  props: ModalBodyProps & React.RefAttributes<ViewRef | ScrollViewRef>,
) {
  const { ref, children, style, contentContainerStyle, ...elementProps } =
    props;

  const { scrollable, fullscreen } = useForcedContext(ModalContext);

  const fullscreenName = getFullscreenName(fullscreen);

  const classes = getStyles(styles, [
    '.modal-body',
    fullscreenName && `${fullscreenName} .modal-body`,
  ]);

  const FlexView = scrollable ? ScrollView : View;

  return (
    <FlexView
      {...elementProps}
      // @ts-expect-error Type of ref depends on component.
      ref={ref}
      style={scrollable ? style : [classes, style]}
      contentContainerStyle={
        scrollable ? [classes, contentContainerStyle] : undefined
      }
    >
      {children}
    </FlexView>
  );
}

export default ModalBody;
