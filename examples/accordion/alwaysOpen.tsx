import React from 'react';
import { Accordion, Text } from 'bootstrap-rn';

const ITEMS = [1, 2, 3];

export default function AccordionAlwaysOpen() {
  return (
    <Accordion alwaysOpen defaultActiveTarget={['item-1', 'item-2']}>
      {ITEMS.map((item) => (
        <Accordion.Item key={item} target={`item-${item}`}>
          <Accordion.Header>
            <Text>Accordion item {item}</Text>
          </Accordion.Header>
          <Accordion.Body>
            <Text>This is the body of item {item}.</Text>
          </Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
