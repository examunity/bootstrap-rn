import React, { useState } from 'react';
import { View as BaseView } from 'react-native';
import type { StyleProp as BaseStyleProp, ViewStyle } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import { normalizeNumber } from '../../style/math';
import View, { ViewProps, ViewRef } from '../View';
import { add } from '../../theme/functions';
import { getStyles } from '../../utils';
import useControlledState from '../../hooks/useControlledState';
import useMedia from '../../hooks/useMedia';
import useStyle from '../../hooks/useStyle';
import type { ThemeVariables } from '../../types';
import RangeInput from './internals/RangeInput';
import { getRangePosition, normalizeRangeValue } from './rangeValue';

export interface RangeProps extends Pick<
  ViewProps,
  'id' | 'testID' | 'aria-label' | 'aria-labelledby' | 'style' | 'styleName'
> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

const styles = StyleSheet.create({
  '.form-range': css`
    justify-content: center; // added for bootstrap-rn
    width: 100%;
    height: ${add(
      (t: ThemeVariables) => t['form-range-thumb-height'],
      add(
        (t: ThemeVariables) => t['form-range-thumb-focus-box-shadow-width'],
        (t: ThemeVariables) => t['form-range-thumb-focus-box-shadow-width'],
      ),
    )};
    padding: 0; // Need to reset padding
    background-color: transparent;
    @include platform(web) {
      cursor: $form-range-track-cursor;
    }
  `,
  '.form-range:disabled': css`
    @include platform(web) {
      cursor: auto;
    }
  `,
  '.form-range::track': css`
    width: $form-range-track-width;
    height: $form-range-track-height;
    background-color: $form-range-track-bg;
    border-radius: $form-range-track-border-radius;
    // @include box-shadow($form-range-track-box-shadow);
  `,
  // Area for the left side of the thumb.
  '.form-range::thumb-area': css`
    position: absolute;
    top: 0;
    right: $form-range-thumb-width;
    bottom: 0;
    left: 0;
    justify-content: center;
  `,
  '.form-range::thumb': css`
    width: $form-range-thumb-width;
    height: $form-range-thumb-height;
    background-color: $form-range-thumb-bg;
    border-width: $form-range-thumb-border;
    border-radius: $form-range-thumb-border-radius;
    // @include box-shadow($form-range-thumb-box-shadow);
    // @include transition($form-range-thumb-transition);
  `,
  '.form-range:focus::thumb': css`
    @include platform(web) {
      box-shadow: $form-range-thumb-focus-box-shadow;
    }
  `,
  '.form-range::thumb:active': css`
    background-color: $form-range-thumb-active-bg;
  `,
  '.form-range:disabled::thumb': css`
    background-color: $form-range-thumb-disabled-bg;
  `,
});

const visualStyle = { pointerEvents: 'none' } as const;

function Range(props: RangeProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    value: controlledValue,
    min = 0,
    max = 100,
    step = 1,
    defaultValue = min + (max - min) / 2,
    onValueChange,
    disabled = false,
    style,
    styleName,
    ...elementProps
  } = props;

  const [value, setValue] = useControlledState<number>(
    normalizeRangeValue(defaultValue, { min, max, step }),
    controlledValue,
    onValueChange,
  );
  const [active, setActive] = useState(false);
  const [focused, setFocused] = useState(false);

  const media = useMedia();

  const classes = getStyles(styles, [
    '.form-range',
    disabled && '.form-range:disabled',
  ]);
  const thumbClasses = getStyles(styles, [
    '.form-range::thumb',
    focused && '.form-range:focus::thumb',
    active && '.form-range::thumb:active',
    disabled && '.form-range:disabled::thumb',
  ]);

  const resolveStyle = useStyle([classes, style], styleName);

  const position = getRangePosition(value, { min, max });

  return (
    <RangeInput
      {...elementProps}
      ref={ref}
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={setValue}
      onActiveChange={setActive}
      onFocusChange={setFocused}
      disabled={disabled}
      thumbWidth={normalizeNumber(StyleSheet.value('form-range-thumb-width'))}
      style={resolveStyle({ media }) as BaseStyleProp<ViewStyle>}
    >
      <View style={[getStyles(styles, ['.form-range::track']), visualStyle]} />
      <View
        style={[getStyles(styles, ['.form-range::thumb-area']), visualStyle]}
      >
        <BaseView style={{ marginLeft: `${position * 100}%` }}>
          <View style={thumbClasses} />
        </BaseView>
      </View>
    </RangeInput>
  );
}

export default Range;
