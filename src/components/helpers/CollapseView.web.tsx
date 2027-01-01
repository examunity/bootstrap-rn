import React, { useLayoutEffect, useRef } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import parseTransition from '../../style/parseTransition';
import useTransition from '../../hooks/useTransition';
import { concatRefs, getStyles } from '../../utils';
import View, { ViewRef } from '../View';
import type { CollapseViewProps } from './CollapseView';

const styles = StyleSheet.create({
  '.collapsing': css`
    // height: 0;
    overflow: hidden;
    // The transition is done by the component, see below.
    // @include transition($transition-collapse);
  `,
});

// Everything that takes up vertical space. With the height only, e.g. a padding
// would remain until the end of the transition and then disappear at once.
const COLLAPSED = {
  height: '0px',
  minHeight: '0px',
  marginTop: '0px',
  marginBottom: '0px',
  borderTopWidth: '0px',
  borderBottomWidth: '0px',
  paddingTop: '0px',
  paddingBottom: '0px',
};

const PROPERTIES = Object.keys(COLLAPSED) as (keyof typeof COLLAPSED)[];

const getSize = (element: HTMLElement) => {
  const computedStyle = getComputedStyle(element);

  return Object.fromEntries(
    PROPERTIES.map((property) => [property, computedStyle[property]]),
  );
};

// Shows and hides its children by changing the height.
//
// Web: A css transition isn't possible for an automatic height, so the element
// is animated between its current and its final size.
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
  const animationRef = useRef<Animation | null>(null);

  const transition = animated && StyleSheet.value('transition-collapse');

  const { phase } = useTransition(visible, { transition, property: 'height' });

  useLayoutEffect(() => {
    const element = elementRef.current as unknown as HTMLElement | null;

    if (!element) {
      return;
    }

    // A running animation is continued from its current size.
    const currentSize = animationRef.current && getSize(element);

    animationRef.current?.cancel();
    animationRef.current = null;

    if (phase !== 'opening' && phase !== 'closing') {
      return;
    }

    const size = getSize(element);
    const { duration, delay, timingFunction } = parseTransition(
      transition,
      'height',
    );

    // Not available in test environments like jsdom.
    animationRef.current =
      element.animate?.(
        phase === 'opening'
          ? [currentSize ?? COLLAPSED, size]
          : [currentSize ?? size, COLLAPSED],
        { duration, delay, easing: timingFunction, fill: 'both' },
      ) ?? null;
  }, [phase, transition]);

  return (
    <View
      {...elementProps}
      ref={concatRefs(ref, elementRef)}
      style={[
        // First, so that an expanded navbar can show it with a media query.
        phase === 'hidden' && { display: 'none' },
        wrapperStyle,
        style,
        (phase === 'opening' || phase === 'closing') &&
          getStyles(styles, ['.collapsing']),
      ]}
    />
  );
}

export default CollapseView;
