import React, { useState } from 'react';
import { View as BaseView } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import useTransition from '../../hooks/useTransition';
import View, { ViewProps, ViewRef } from '../View';
import AnimatedView from './AnimatedView';

export interface CollapseViewProps extends ViewProps {
  visible: boolean;
  // Style of the outer element, which is the same element on web.
  wrapperStyle?: ViewProps['style'];
  // Whether the height changes with a transition.
  animated?: boolean;
}

// Shows and hides its children by changing the height.
//
// Native: The height of the content has to be measured, also while the visible
// height is zero, so the content has its own element. It has no height while the
// view is hidden, so it is measured (again) when the view opens.
function CollapseView(props: CollapseViewProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    visible,
    wrapperStyle,
    animated = true,
    ...elementProps
  } = props;

  const [height, setHeight] = useState<number | null>(null);

  const { phase, progress } = useTransition(visible, {
    transition: animated && StyleSheet.value('transition-collapse'),
    property: 'height',
    ready: height !== null,
  });

  const hidden = phase === 'hidden';

  const animatedStyle = phase !== 'visible' && {
    height: progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, height ?? 0],
    }) as unknown as number,
    // Clips the content like hidden. But with hidden the content would be laid
    // out within the current height, so texts would be squeezed or missing.
    overflow: 'scroll' as const,
  };

  return (
    <AnimatedView
      style={[wrapperStyle, animatedStyle, hidden && { display: 'none' }]}
    >
      <BaseView
        onLayout={(event) => {
          if (!hidden) {
            setHeight(event.nativeEvent.layout.height);
          }
        }}
      >
        <View {...elementProps} ref={ref} />
      </BaseView>
    </AnimatedView>
  );
}

export default CollapseView;
