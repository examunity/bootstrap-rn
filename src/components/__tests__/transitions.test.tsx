import React from 'react';
import { StyleSheet, View } from 'react-native';
import { act } from 'react-test-renderer';
import Button from '../buttons/Button';
import Collapse from '../collapse/Collapse';
import Modal from '../modal/Modal';
import Offcanvas from '../offcanvas/Offcanvas';
import Picker from '../forms/Picker';
import PortalHost from '../helpers/PortalHost';
import injectPopover from '../popover/injectPopover';
import injectTooltip from '../tooltip/injectTooltip';
import Text from '../Text';
import render, { cleanup, mockTransitions, press, wait } from './render';

beforeEach(mockTransitions);

afterEach(() => {
  cleanup();
  jest.useRealTimers();
});

type Style = {
  opacity?: number;
  height?: number;
  display?: string;
  overflow?: string;
  transform?: Record<string, number>[];
};

type Renderer = ReturnType<typeof render>;

const findHosts = ({ root }: Renderer, name: string) =>
  root.findAll(
    (node) => typeof node.type === 'string' && node.props[name] !== undefined,
  );

const getElement = (result: Renderer) =>
  findHosts(result, 'testID').find((node) => node.props.testID === 'element');

const getStyle = (result: Renderer) =>
  StyleSheet.flatten(getElement(result)?.props.style) as Style;

const layout = (result: Renderer, size: object) =>
  act(() => {
    findHosts(result, 'onLayout').forEach((node) => {
      node.props.onLayout({ nativeEvent: { layout: size } });
    });
  });

describe('Collapse', () => {
  const collapse = (visible: boolean) => (
    <Collapse.Provider visible={visible}>
      <Collapse testID="element">
        <Text>Text</Text>
      </Collapse>
    </Collapse.Provider>
  );

  // The height is set on the element around the content.
  const getWrapperStyle = (result: Renderer) => {
    const [content] = findHosts(result, 'onLayout');
    let node = content.parent;

    while (node && typeof node.type !== 'string') {
      node = node.parent;
    }

    return StyleSheet.flatten(node?.props.style) as Style | undefined;
  };

  const getHeight = (result: Renderer) => getWrapperStyle(result)?.height;
  const getDisplay = (result: Renderer) => getWrapperStyle(result)?.display;

  it('opens after the content is measured', () => {
    const result = render(collapse(false));
    expect(getElement(result)).toBeDefined();
    expect(getDisplay(result)).toBe('none');
    // Hidden elements have no height.
    layout(result, { height: 0 });

    result.update(collapse(true));
    expect(getDisplay(result)).toBeUndefined();
    wait(1000);
    expect(getHeight(result)).toBe(0);
    // With hidden the content would be squeezed into the current height.
    expect(getWrapperStyle(result)?.overflow).toBe('scroll');

    layout(result, { height: 200 });
    wait(175);
    expect(getHeight(result)).toBeGreaterThan(20);
    expect(getHeight(result)).toBeLessThan(200);

    // The height is automatic again.
    wait(400);
    expect(getHeight(result)).toBeUndefined();
  });

  it('is hidden after it closed', () => {
    const result = render(collapse(true));
    layout(result, { height: 200 });
    expect(getHeight(result)).toBeUndefined();

    result.update(collapse(false));
    expect(getHeight(result)).toBe(200);
    wait(175);
    expect(getHeight(result)).toBeLessThan(200);
    expect(getHeight(result)).toBeGreaterThan(0);
    expect(getDisplay(result)).toBeUndefined();
    wait(400);
    expect(getElement(result)).toBeDefined();
    expect(getDisplay(result)).toBe('none');

    // The layout of the hidden element doesn't change the measured height.
    layout(result, { height: 0 });
    result.update(collapse(true));
    wait(175);
    expect(getHeight(result)).toBeGreaterThan(20);
  });

  it('can be opened again while it closes', () => {
    const result = render(collapse(true));
    layout(result, { height: 200 });

    result.update(collapse(false));
    wait(100);
    const height = getHeight(result) as number;

    result.update(collapse(true));
    expect(getHeight(result)).toBe(height);
    wait(500);
    expect(getHeight(result)).toBeUndefined();
    expect(getElement(result)).toBeDefined();
  });
});

describe('Modal', () => {
  const modal = (visible: boolean, onClose = () => {}) => (
    <>
      <Modal visible={visible} onClose={onClose} testID="element">
        <Text>Text</Text>
      </Modal>
      <PortalHost />
    </>
  );

  it('fades', () => {
    const result = render(modal(false));
    expect(getElement(result)).toBeUndefined();

    result.update(modal(true));
    expect(getStyle(result).opacity).toBe(0);
    wait(400);
    expect(getStyle(result).opacity).toBe(1);

    result.update(modal(false));
    expect(getElement(result)).toBeDefined();
    wait(400);
    expect(getElement(result)).toBeUndefined();
  });

  it('is shown at once if it is visible from the beginning', () => {
    expect(getStyle(render(modal(true))).opacity).toBe(1);
  });
});

describe('Offcanvas', () => {
  const offcanvas = (visible: boolean) => (
    <>
      <Offcanvas visible={visible} placement="end" testID="element">
        <View />
      </Offcanvas>
      <PortalHost />
    </>
  );

  const getPosition = (result: Renderer) =>
    getStyle(result).transform?.[0].translateX;

  it('moves by its own size', () => {
    const result = render(offcanvas(false));

    result.update(offcanvas(true));
    wait(1000);
    // Outside of the window until it is measured.
    expect(getPosition(result)).toBeGreaterThan(400);

    layout(result, { width: 400, height: 900 });
    expect(getPosition(result)).toBe(400);
    wait(400);
    expect(getPosition(result)).toBe(0);

    result.update(offcanvas(false));
    wait(400);
    expect(getElement(result)).toBeUndefined();
  });
});

describe('Picker', () => {
  it('opens and closes its menu with a transition', () => {
    const result = render(
      <>
        <Picker selectedValue="a">
          <Picker.Item label="First" value="a" />
        </Picker>
        <PortalHost />
      </>,
    );
    const getMenu = () =>
      result.root.findAll(
        (node) => typeof node.type === 'string' && node.props.role === 'dialog',
      )[0];
    const getPosition = () =>
      (StyleSheet.flatten(getMenu().props.style) as Style).transform?.[0]
        .translateY;

    expect(getMenu()).toBeUndefined();

    press(result.getPressable((node) => node.props.role === 'combobox'));
    layout(result, { width: 400, height: 200 });
    expect(getPosition()).toBe(200);
    wait(400);
    expect(getPosition()).toBe(0);

    press(result.getPressable((node) => node.props['aria-selected']));
    expect(getMenu()).toBeDefined();
    wait(400);
    expect(getMenu()).toBeUndefined();
  });
});

const PopoverButton = injectPopover(Button);
const TooltipButton = injectTooltip(Button);

describe.each([
  [
    'Popover',
    1,
    (visible: boolean) => (
      <PopoverButton
        visible={visible}
        popover={{ title: 'Title', content: <Text>Text</Text> }}
      />
    ),
  ],
  [
    'Tooltip',
    0.9,
    (visible: boolean) => (
      <TooltipButton visible={visible} tooltip={{ title: 'Text' }} />
    ),
  ],
])('%s', (_, visibleOpacity, getTarget) => {
  const overlay = (visible: boolean) => (
    <>
      {getTarget(visible)}
      <PortalHost />
    </>
  );

  // The overlay is the only element with an id.
  const getOpacity = (result: Renderer) => {
    const [node] = findHosts(result, 'id');

    return node && (StyleSheet.flatten(node.props.style) as Style).opacity;
  };

  // Native views only support numbers, so animated values must be resolved.
  it('fades', () => {
    const result = render(overlay(false));
    expect(getOpacity(result)).toBeUndefined();

    result.update(overlay(true));
    expect(getOpacity(result)).toBe(0);
    wait(400);
    expect(getOpacity(result)).toBe(visibleOpacity);

    result.update(overlay(false));
    expect(getOpacity(result)).toBe(visibleOpacity);
    wait(400);
    expect(getOpacity(result)).toBeUndefined();
  });
});
