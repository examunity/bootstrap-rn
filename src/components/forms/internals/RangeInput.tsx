import React, { useMemo, useRef } from 'react';
import {
  AccessibilityActionEvent,
  LayoutChangeEvent,
  PanResponder,
  View as BaseView,
} from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import type { ViewRef } from '../../View';
import { normalizeRangeValue, RangeLimits } from '../rangeValue';

export interface RangeInputProps extends RangeLimits {
  children: React.ReactNode;
  value: number;
  onChange: (value: number) => void;
  onActiveChange: (active: boolean) => void;
  onFocusChange: (focused: boolean) => void;
  disabled: boolean;
  thumbWidth: number;
  style: StyleProp<ViewStyle>;
  id?: string;
  testID?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

const ACTIONS = [{ name: 'increment' }, { name: 'decrement' }];

function RangeInput(props: RangeInputProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    value,
    onChange,
    min,
    max,
    step,
    disabled,
    style,
    id,
    testID,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
  } = props;

  const widthRef = useRef(0);
  const startRef = useRef(0);

  // The handlers are created once, but need the current props.
  const propsRef = useRef(props);
  propsRef.current = props;

  const responder = useMemo(() => {
    const change = (x: number) => {
      const { thumbWidth, ...current } = propsRef.current;
      const trackWidth = widthRef.current - thumbWidth;

      if (trackWidth <= 0) {
        return;
      }

      const position = (x - thumbWidth / 2) / trackWidth;

      current.onChange(
        normalizeRangeValue(
          current.min + position * (current.max - current.min),
          current,
        ),
      );
    };

    const handleEnd = () => propsRef.current.onActiveChange(false);

    return PanResponder.create({
      onStartShouldSetPanResponder: () => !propsRef.current.disabled,
      onMoveShouldSetPanResponder: () => !propsRef.current.disabled,
      // Keep the gesture inside of a scroll view.
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (event) => {
        startRef.current = event.nativeEvent.locationX;
        propsRef.current.onActiveChange(true);
        change(startRef.current);
      },
      onPanResponderMove: (_, { dx }) => change(startRef.current + dx),
      onPanResponderRelease: handleEnd,
      onPanResponderTerminate: handleEnd,
    });
  }, []);

  const handleAction = (event: AccessibilityActionEvent) => {
    const direction = event.nativeEvent.actionName === 'increment' ? 1 : -1;

    onChange(normalizeRangeValue(value + direction * step, { min, max, step }));
  };

  return (
    <BaseView
      {...responder.panHandlers}
      ref={ref}
      id={id}
      testID={testID}
      accessible
      role="slider"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-disabled={disabled}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      accessibilityActions={disabled ? undefined : ACTIONS}
      onAccessibilityAction={disabled ? undefined : handleAction}
      onLayout={(event: LayoutChangeEvent) => {
        widthRef.current = event.nativeEvent.layout.width;
      }}
      style={style}
    >
      {children}
    </BaseView>
  );
}

export default RangeInput;
