import React from 'react';
import { StyleSheet } from 'react-native';
import type { ReactTestInstance } from 'react-test-renderer';
import Accordion from '../accordion/Accordion';
import type { AccordionProps } from '../accordion/Accordion';
import Text from '../Text';
import render, { cleanup, mockTransitions, press, wait } from './render';

// Closed items are hidden after the transition.
const DURATION = 400;

beforeEach(mockTransitions);

afterEach(() => {
  cleanup();
  jest.useRealTimers();
});

const isHidden = (node: ReactTestInstance | null): boolean =>
  !!node &&
  (StyleSheet.flatten(node.props.style)?.display === 'none' ||
    isHidden(node.parent));

const accordion = (props: Partial<AccordionProps> = {}) => (
  <Accordion {...props}>
    {['a', 'b'].map((target) => (
      <Accordion.Item key={target} target={target}>
        <Accordion.Header testID={target}>
          <Text>Title</Text>
        </Accordion.Header>
        <Accordion.Body>
          <Text>{target}</Text>
        </Accordion.Body>
      </Accordion.Item>
    ))}
  </Accordion>
);

const setup = (props?: Partial<AccordionProps>) => {
  const result = render(accordion(props));

  return {
    ...result,
    toggle: (target: string) => {
      press(result.getPressable((node) => node.props.testID === target));
      wait(DURATION);
    },
    update: (element: React.ReactElement) => {
      result.update(element);
      wait(DURATION);
    },
    getOpen: () =>
      result.root
        .findAll((node) => (node.type as unknown) === 'Text')
        .filter((node) => !isHidden(node))
        .flatMap((node) => node.children)
        .filter((text) => text !== 'Title'),
  };
};

describe('Accordion', () => {
  it('has one open item', () => {
    const { toggle, getOpen } = setup();

    expect(getOpen()).toEqual([]);
    toggle('a');
    expect(getOpen()).toEqual(['a']);
    toggle('b');
    expect(getOpen()).toEqual(['b']);
    toggle('b');
    expect(getOpen()).toEqual([]);
  });

  it('keeps the content of closed items', () => {
    const { getTexts, getOpen } = setup();

    expect(getOpen()).toEqual([]);
    expect(getTexts()).toEqual(['Title', 'a', 'Title', 'b']);
  });

  it('keeps items open with alwaysOpen', () => {
    const { toggle, getOpen } = setup({
      alwaysOpen: true,
      defaultActiveTarget: ['b'],
    });

    toggle('a');
    expect(getOpen()).toEqual(['a', 'b']);
    toggle('b');
    expect(getOpen()).toEqual(['a']);
  });

  it('can be controlled', () => {
    const onChange = jest.fn();
    const { toggle, getOpen, update } = setup({ activeTarget: 'a', onChange });

    toggle('b');
    expect(onChange).toHaveBeenCalledWith(['b']);
    expect(getOpen()).toEqual(['a']);

    update(accordion({ activeTarget: 'b', onChange }));
    expect(getOpen()).toEqual(['b']);

    update(accordion({ activeTarget: null, onChange }));
    expect(getOpen()).toEqual([]);
  });
});
