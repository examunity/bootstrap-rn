import React from 'react';
import {
  ScrollView,
  StyleSheet as BaseStyleSheet,
  TextInput,
} from 'react-native';
import { act } from 'react-test-renderer';
import type { ReactTestInstance } from 'react-test-renderer';
import FloatingLabel from '../forms/FloatingLabel';
import Input from '../forms/Input';
import Picker from '../forms/Picker';
import Range from '../forms/Range';
import PortalHost from '../helpers/PortalHost';
import Navbar from '../navbar/Navbar';
import Pressable from '../Pressable';
import Text from '../Text';
import { getRangePosition, normalizeRangeValue } from '../forms/rangeValue';
import render, { cleanup, press } from './render';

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

describe('Picker', () => {
  type Renderer = ReturnType<typeof render>;

  const getField = ({ getPressable }: Renderer) =>
    getPressable((node) => node.props.role === 'combobox');
  const getItem = ({ getPressable }: Renderer, label: string) =>
    getPressable(
      (node) =>
        node.props['aria-selected'] !== undefined &&
        node.findAllByProps({ children: label }).length > 0,
    );
  const getStyle = (node: ReactTestInstance) =>
    BaseStyleSheet.flatten(node.props.style);
  const getTextStyle = (node: ReactTestInstance) =>
    getStyle(node.find((child) => (child.type as unknown) === 'Text'));

  it('selects an item in the menu', () => {
    const onValueChange = jest.fn();
    const result = render(
      <>
        <Picker selectedValue="b" onValueChange={onValueChange}>
          <Picker.Item label="First" value="a" />
          <Picker.Item label="Second" value="b" />
          <Picker.Item label="Third" value="c" disabled />
        </Picker>
        <PortalHost />
      </>,
    );

    expect(result.getTexts()).toEqual(['Second']);
    press(getField(result));
    expect(result.getTexts()).toEqual(['Second', 'First', 'Second', 'Third']);

    const [first, second, third] = ['First', 'Second', 'Third'].map((label) =>
      getItem(result, label),
    );

    expect(first.props['aria-selected']).toBe(false);
    expect(second.props['aria-selected']).toBe(true);
    expect(third.props.disabled).toBe(true);
    expect(getStyle(second).backgroundColor).not.toBe(
      getStyle(first).backgroundColor,
    );
    expect(getTextStyle(third).color).not.toBe(getTextStyle(first).color);
    expect(getTextStyle(second).color).not.toBe(getTextStyle(first).color);

    // The items fill the whole width of the menu.
    expect(getStyle(first).width).toBe('100%');
    expect(
      BaseStyleSheet.flatten(
        result.root.findByType(ScrollView).props.contentContainerStyle,
      ),
    ).toMatchObject({ paddingTop: 0, paddingLeft: 0 });

    press(first);
    expect(onValueChange).toHaveBeenCalledWith('a');
  });

  it('hides its menu inside of an expanded navbar', () => {
    const result = render(
      <>
        <Navbar expand>
          <Picker selectedValue="a">
            <Picker.Item label="First" value="a" />
          </Picker>
        </Navbar>
        <PortalHost />
      </>,
    );

    expect(result.getTexts()).toEqual(['First']);
    press(getField(result));
    expect(result.getTexts()).toEqual(['First', 'First']);
  });

  it('mounts a custom menu only while it is open', () => {
    const result = render(
      <Picker
        selectedValue="a"
        MenuComponent={({ onClose }) => (
          <Pressable testID="close" onPress={onClose}>
            <Text>Menu</Text>
          </Pressable>
        )}
      >
        <Picker.Item label="First" value="a" />
      </Picker>,
    );

    expect(result.getTexts()).toEqual(['First']);
    press(getField(result));
    expect(result.getTexts()).toEqual(['First', 'Menu']);
    press(result.getPressable((node) => node.props.testID === 'close'));
    expect(result.getTexts()).toEqual(['First']);
  });

  it('supports conditional items', () => {
    const result = render(
      <>
        <Picker selectedValue="b">
          {false}
          {null}
          <Picker.Item label="Second" value="b" />
        </Picker>
        <PortalHost />
      </>,
    );

    expect(result.getTexts()).toEqual(['Second']);
    press(getField(result));
    expect(result.getTexts()).toEqual(['Second', 'Second']);
  });

  it('exposes its value if it has a label', () => {
    const getValue = (element: React.ReactElement) =>
      getField(render(element)).props.accessibilityValue;
    const item = <Picker.Item label="First" value="a" />;

    expect(
      getValue(
        <FloatingLabel label="Label">
          <Picker selectedValue="a">{item}</Picker>
        </FloatingLabel>,
      ),
    ).toEqual({ text: 'First' });
    // The text is read by default.
    expect(getValue(<Picker selectedValue="a">{item}</Picker>)).toBe(undefined);
  });
});
