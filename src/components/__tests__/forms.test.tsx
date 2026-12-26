import React from 'react';
import { StyleSheet as BaseStyleSheet, TextInput } from 'react-native';
import { act } from 'react-test-renderer';
import FloatingLabel from '../forms/FloatingLabel';
import Input from '../forms/Input';
import Range from '../forms/Range';
import { getRangePosition, normalizeRangeValue } from '../forms/rangeValue';
import render, { cleanup } from './render';

afterEach(cleanup);

describe('range values', () => {
  it('returns the nearest step within the limits', () => {
    const limits = { min: 0, max: 10, step: 4 };

    expect(normalizeRangeValue(-5, limits)).toBe(0);
    expect(normalizeRangeValue(5, limits)).toBe(4);
    expect(normalizeRangeValue(7, limits)).toBe(8);
    // 12 would be more than the maximum.
    expect(normalizeRangeValue(10, limits)).toBe(8);
  });

  it('has no floating point errors', () => {
    expect(normalizeRangeValue(0.3, { min: 0, max: 1, step: 0.1 })).toBe(0.3);
    expect(normalizeRangeValue(1, { min: 0, max: 1, step: 0.1 })).toBe(1);
  });

  it('returns the position', () => {
    expect(getRangePosition(5, { min: 0, max: 20 })).toBe(0.25);
    expect(getRangePosition(30, { min: 0, max: 20 })).toBe(1);
    expect(getRangePosition(0, { min: 0, max: 0 })).toBe(0);
  });
});

describe('Range', () => {
  it('changes its value with accessibility actions', () => {
    const onValueChange = jest.fn();
    const { root } = render(
      <Range step={5} onValueChange={onValueChange} testID="range" />,
    );
    const getSlider = () =>
      root.find(
        (node) =>
          (node.type as unknown) === 'View' && node.props.testID === 'range',
      );
    const run = (actionName: string) =>
      act(() =>
        getSlider().props.onAccessibilityAction({
          nativeEvent: { actionName },
        }),
      );

    expect(
      getSlider().props['aria-valuenow'] ??
        getSlider().props.accessibilityValue?.now,
    ).toBe(50);
    run('increment');
    expect(onValueChange).toHaveBeenLastCalledWith(55);
    run('decrement');
    run('decrement');
    expect(onValueChange).toHaveBeenLastCalledWith(45);
  });
});

describe('FloatingLabel', () => {
  it('moves the label if the input is focused or has a value', () => {
    const { root } = render(
      <FloatingLabel label="Label">
        <Input />
      </FloatingLabel>,
    );
    const { props } = root.findByType(TextInput);
    const isFloating = () =>
      root.findAll((node) => {
        const style = BaseStyleSheet.flatten(node.props.style);

        return typeof node.type === 'string' && !!style?.transform;
      }).length > 0;

    expect(props['aria-label']).toBe('Label');
    expect(isFloating()).toBe(false);
    act(() => props.onFocus({}));
    expect(isFloating()).toBe(true);
    act(() => props.onBlur({}));
    expect(isFloating()).toBe(false);
    act(() => props.onChangeText('Text'));
    expect(isFloating()).toBe(true);
  });
});
