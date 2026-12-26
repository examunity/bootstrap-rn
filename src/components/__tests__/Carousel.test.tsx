import React from 'react';
import { AccessibilityInfo } from 'react-native';
import { act } from 'react-test-renderer';
import Carousel from '../carousel/Carousel';
import type { CarouselProps } from '../carousel/Carousel';
import Text from '../Text';
import render, { cleanup, press } from './render';

beforeEach(() => {
  jest.useFakeTimers();
  // Never resolves, as it would update the state outside of act.
  jest
    .spyOn(AccessibilityInfo, 'isReduceMotionEnabled')
    .mockReturnValue(new Promise(() => {}));
});

afterEach(() => {
  cleanup();
  jest.useRealTimers();
});

const carousel = (props: Partial<CarouselProps> = {}) => (
  <Carousel {...props}>
    <Carousel.Item>
      <Text>1</Text>
    </Carousel.Item>
    <Carousel.Item interval={5000}>
      <Text>2</Text>
    </Carousel.Item>
    <Carousel.Item>
      <Text>3</Text>
    </Carousel.Item>
  </Carousel>
);

const setup = (props?: Partial<CarouselProps>) => {
  const result = render(carousel(props));
  const getButton = (label: string) =>
    result.getPressable((node) => node.props['aria-label'] === label);

  return {
    ...result,
    getButton,
    click: (label: string) => press(getButton(label)),
    getIndex: () =>
      [1, 2, 3].findIndex(
        (position) => getButton(`Slide ${position}`).props['aria-selected'],
      ),
  };
};

const wait = (time: number) =>
  act(() => {
    jest.advanceTimersByTime(time);
  });

describe('Carousel', () => {
  it('changes the item with the controls and indicators', () => {
    const { click, getIndex } = setup();

    expect(getIndex()).toBe(0);
    click('Next');
    expect(getIndex()).toBe(1);
    click('Slide 3');
    expect(getIndex()).toBe(2);
    click('Next');
    expect(getIndex()).toBe(0);
    click('Previous');
    expect(getIndex()).toBe(2);
  });

  it('stops at the ends without wrap', () => {
    const { click, getButton, getIndex } = setup({ wrap: false });

    expect(getButton('Previous').props.disabled).toBe(true);
    click('Next');
    click('Next');
    expect(getIndex()).toBe(2);
    expect(getButton('Next').props.disabled).toBe(true);
  });

  it('changes the item after the interval', () => {
    const { getIndex } = setup({ interval: 1000 });

    wait(999);
    expect(getIndex()).toBe(0);
    wait(1);
    expect(getIndex()).toBe(1);
    // The second item has its own interval.
    wait(4999);
    expect(getIndex()).toBe(1);
    wait(1);
    expect(getIndex()).toBe(2);
  });

  it('does not change the item without an interval', () => {
    const { getIndex } = setup();

    wait(60000);
    expect(getIndex()).toBe(0);
  });

  it('can be controlled', () => {
    const onChange = jest.fn();
    const { click, getIndex, update } = setup({ index: 0, onChange });

    click('Next');
    expect(onChange).toHaveBeenCalledWith(1);
    expect(getIndex()).toBe(0);

    update(carousel({ index: 1, onChange }));
    expect(getIndex()).toBe(1);
  });
});
