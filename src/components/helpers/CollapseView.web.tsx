import React, { useLayoutEffect, useRef, useState } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import useTransition from '../../hooks/useTransition';
import { concatRefs, getStyles } from '../../utils';
import View, { ViewRef } from '../View';
import type { CollapseViewProps } from './CollapseView';

const styles = StyleSheet.create({
  '.collapsing': css`
    // height: 0;
    overflow: hidden;
    @include transition($transition-collapse);
  `,
});

// Shows and hides its children by changing the height.
//
// Web: The height is animated by css. This isn't possible for an automatic
// height, so it is only set during the transition.
function CollapseView(props: CollapseViewProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    visible,
    wrapperStyle,
    animated = true,
    style,
    ...elementProps
  } = props;

  const elementRef = useRef<ViewRef>(null);
  // Undefined for the automatic height of the visible element.
  const [height, setHeight] = useState(visible ? undefined : 0);

  const { phase } = useTransition(visible, {
    transition: animated && StyleSheet.value('transition-collapse'),
    property: 'height',
  });

  useLayoutEffect(() => {
    const element = elementRef.current as unknown as HTMLElement | null;

    if (phase === 'opening' && element) {
      const border = element.offsetHeight - element.clientHeight;
      setHeight(element.scrollHeight + border);
    }

    if (phase === 'closing' && element) {
      // Start from the current height, which has to be computed once.
      element.style.height = `${element.getBoundingClientRect().height}px`;
      element.getBoundingClientRect();
      setHeight(0);
    }

    if (phase === 'visible' || phase === 'hidden') {
      setHeight(phase === 'visible' ? undefined : 0);
    }
  }, [phase]);

  return (
    <View
      {...elementProps}
      ref={concatRefs(ref, elementRef)}
      style={[
        // First, so that an expanded navbar can show it with a media query.
        phase === 'hidden' && { display: 'none' },
        wrapperStyle,
        style,
        (phase === 'opening' || phase === 'closing') && [
          getStyles(styles, ['.collapsing']),
          { height },
        ],
      ]}
    />
  );
}

export default CollapseView;
