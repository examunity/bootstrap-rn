import React from 'react';
import {
  Blockquote,
  Code,
  DisplayHeading,
  Heading,
  Link,
  Paragraph,
  Placeholders,
  Text,
} from '../../../src';
import type { Case, CaseFile } from '../types';

const sizes = [1, 2, 3, 4, 5, 6] as const;

const text = (
  name: string,
  html: string,
  element: React.ReactElement,
): Case => ({
  name,
  inline: true,
  html,
  element,
});

const file: CaseFile = {
  cases: [
    text(
      'text',
      `<span data-testid="text">Text</span>`,
      <Text testID="text">Text</Text>,
    ),
    text(
      'strong',
      `<strong data-testid="text">Text</strong>`,
      <Text bold testID="text">
        Text
      </Text>,
    ),
    text(
      'em',
      `<em data-testid="text">Text</em>`,
      <Text italic testID="text">
        Text
      </Text>,
    ),
    text(
      'small',
      `<small class="small" data-testid="text">Text</small>`,
      <Text small testID="text">
        Text
      </Text>,
    ),
    text(
      'mark',
      `<mark class="mark" data-testid="text">Text</mark>`,
      <Text mark testID="text">
        Text
      </Text>,
    ),
    text(
      'code',
      `<code data-testid="text">Text</code>`,
      <Code testID="text">Text</Code>,
    ),
    {
      ...text(
        'a',
        `<a href="#" data-testid="text">Text</a>`,
        <Link testID="text">Text</Link>,
      ),
      states: ['hover'],
    },
    ...sizes.flatMap((size): Case[] => [
      {
        name: `h${size}`,
        html: `<h${size} class="h${size}" data-testid="heading">Text</h${size}>`,
        element: (
          <Heading size={size} testID="heading">
            Text
          </Heading>
        ),
      },
      {
        name: `display-${size}`,
        html: `<h1 class="display-${size}" data-testid="heading">Text</h1>`,
        element: (
          <DisplayHeading size={size} testID="heading">
            Text
          </DisplayHeading>
        ),
      },
    ]),
    {
      name: 'p',
      html: `<p data-testid="paragraph">Text</p>`,
      element: <Paragraph testID="paragraph">Text</Paragraph>,
    },
    {
      name: 'lead',
      html: `<p class="lead" data-testid="paragraph">Text</p>`,
      element: (
        <Paragraph lead testID="paragraph">
          Text
        </Paragraph>
      ),
    },
    {
      name: 'blockquote',
      html: `<blockquote class="blockquote" data-testid="blockquote">Text</blockquote>`,
      element: (
        <Blockquote testID="blockquote">
          <Text>Text</Text>
        </Blockquote>
      ),
    },
    {
      name: 'placeholders',
      html: `<div data-testid="placeholders">Text</div>`,
      element: (
        <Placeholders testID="placeholders">
          <Text>Text</Text>
        </Placeholders>
      ),
    },
  ],
};

export default file;
