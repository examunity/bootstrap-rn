import React from 'react';
import { Accordion, Heading, Text } from 'bootstrap-rn';
import type { AccordionProps } from 'bootstrap-rn';
import Sample from './Sample';

const ITEMS = [1, 2, 3];

function SampleItems(props: Omit<AccordionProps, 'children'>) {
  return (
    <Accordion {...props}>
      {ITEMS.map((item) => (
        <Accordion.Item key={item} target={`item-${item}`}>
          <Accordion.Header>
            <Text>{`Accordion item ${item}`}</Text>
          </Accordion.Header>
          <Accordion.Body>
            <Text>{`This is the body of the item ${item}.`}</Text>
          </Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}

function SampleAccordion() {
  return (
    <>
      <Heading size={2}>Accordion</Heading>
      <Sample title="Default">
        <SampleItems defaultActiveTarget="item-1" />
      </Sample>
      <Sample title="Flush">
        <SampleItems flush />
      </Sample>
      <Sample title="Always open">
        <SampleItems alwaysOpen defaultActiveTarget={['item-1', 'item-2']} />
      </Sample>
    </>
  );
}

export default SampleAccordion;
