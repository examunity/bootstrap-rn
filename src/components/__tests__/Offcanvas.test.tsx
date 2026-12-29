import React from 'react';
import { Dimensions } from 'react-native';
import { act } from 'react-test-renderer';
import CloseButton from '../close/CloseButton';
import Navbar from '../navbar/Navbar';
import type { NavbarProps } from '../navbar/Navbar';
import type { OffcanvasProps } from '../offcanvas/Offcanvas';
import Offcanvas from '../offcanvas/Offcanvas';
import PortalHost from '../helpers/PortalHost';
import Text from '../Text';
import render, { cleanup, mockTransitions, press, wait } from './render';

beforeEach(mockTransitions);

afterEach(() => {
  cleanup();
  jest.useRealTimers();
});

const setWidth = (width: number) =>
  act(() =>
    Dimensions.set({ window: { width, height: 800, scale: 1, fontScale: 1 } }),
  );

const navbar = (expand: NavbarProps['expand'], props?: OffcanvasProps) => (
  <>
    <Navbar expand={expand}>
      <Navbar.Toggler />
      <Offcanvas {...props}>
        <Offcanvas.Header>
          <Offcanvas.Title>Title</Offcanvas.Title>
          <CloseButton dismiss={Navbar} />
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Text>Body</Text>
        </Offcanvas.Body>
      </Offcanvas>
    </Navbar>
    <PortalHost />
  </>
);

it.each([true, 'lg'] as const)(
  'provides its context inside of an expanded navbar (expand: %s)',
  (expand) => {
    setWidth(1000);

    expect(render(navbar(expand)).getTexts()).toEqual(['Title', 'Body']);
  },
);

it('is hidden inside of a collapsed navbar', () => {
  setWidth(400);

  expect(render(navbar('lg')).getTexts()).toEqual([]);
});

describe('inside of a collapsed navbar', () => {
  const pressToggler = ({ getPressable }: ReturnType<typeof render>) => {
    press(
      getPressable((node) => node.props['aria-label'] === 'Toggle navigation'),
    );
    wait(1000);
  };

  beforeEach(() => setWidth(400));

  it.each([undefined, 'lg'] as const)(
    'opens and closes with the navbar (expand: %s)',
    (expand) => {
      const onClose = jest.fn();
      const result = render(navbar(expand, { onClose }));

      expect(result.getTexts()).toEqual([]);

      pressToggler(result);
      expect(result.getTexts()).toEqual(['Title', 'Body']);

      press(
        result.getPressable((node) => node.props['aria-label'] === 'Close'),
      );
      wait(1000);
      expect(result.getTexts()).toEqual([]);
      // The navbar is closed by the button, not by the offcanvas.
      expect(onClose).not.toHaveBeenCalled();
    },
  );

  it('closes the navbar with the backdrop', () => {
    const onClose = jest.fn();
    const result = render(navbar('lg', { onClose }));

    pressToggler(result);
    press(result.getPressable((node) => node.props.accessible === false));
    wait(1000);

    expect(result.getTexts()).toEqual([]);
    expect(onClose).toHaveBeenCalledTimes(1);

    // The navbar is closed as well, so that the next press opens it again.
    pressToggler(result);
    expect(result.getTexts()).toEqual(['Title', 'Body']);
  });

  it('is independent of the navbar if visible is set', () => {
    const hidden = render(navbar('lg', { visible: false }));

    pressToggler(hidden);
    expect(hidden.getTexts()).toEqual([]);
  });
});
