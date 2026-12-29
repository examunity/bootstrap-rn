import React from 'react';
import { Accordion, Text } from '../../../src';
import type { Case, CaseFile } from '../types';

const ITEMS = ['first', 'second', 'last'];

const accordion = (
  active: string,
  flush: boolean,
  states?: Case['states'],
): Case => ({
  name: `accordion${flush ? '-flush' : ''} (${active})`,
  states,
  html: `
    <div class="accordion ${flush ? 'accordion-flush' : ''}">
      ${ITEMS.map((name) => {
        const expanded = name === active;

        return `
          <div class="accordion-item" data-testid="${name}">
            <h2 class="accordion-header">
              <button class="accordion-button ${expanded ? '' : 'collapsed'}" data-testid="${name}-button" data-testid-after="${name}-icon">Title</button>
            </h2>
            <div class="accordion-collapse collapse ${expanded ? 'show' : ''}">
              <div class="accordion-body" ${expanded ? 'data-testid="body"' : ''}>Text</div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `,
  element: (
    <Accordion defaultActiveTarget={active} flush={flush}>
      {ITEMS.map((name) => (
        <Accordion.Item key={name} target={name} testID={name}>
          <Accordion.Header testID={`${name}-button`}>
            <Text>Title</Text>
          </Accordion.Header>
          <Accordion.Body testID={name === active ? 'body' : undefined}>
            <Text>Text</Text>
          </Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  ),
  parts: Object.fromEntries(
    ITEMS.map((name) => [`${name}-icon`, `${name}-button/1`]),
  ),
});

const file: CaseFile = {
  cases: [
    accordion('first', false),
    accordion('second', false, ['focus']),
    accordion('last', false),
    accordion('first', true),
    accordion('last', true),
  ],
  differences: [
    {
      property: 'margin-left',
      part: /-icon$/,
      reason:
        'The title fills the space before the icon instead of an automatic margin.',
    },
  ],
  nativeDifferences: [
    {
      property: [
        'box-shadow',
        'padding-bottom',
        'border-bottom-width',
        'border-bottom-style',
        'border-bottom-color',
      ],
      part: /-button$/,
      reason:
        'Box shadows are only supported on web, so the line below the title is a border.',
    },
  ],
};

export default file;
