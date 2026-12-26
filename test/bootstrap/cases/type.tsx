import React from 'react';
import {
  Blockquote,
  Code,
  DisplayHeading,
  Heading,
  Link,
  List,
  Paragraph,
  Placeholders,
  Text,
} from '../../../src';
import { colors } from '../helpers';
import type { Case, CaseFile } from '../types';

const sizes = [1, 2, 3, 4, 5, 6] as const;

const LIST_PROPERTIES = ['margin-top', 'margin-bottom', 'padding-left'];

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
    text(
      'initialism',
      `<span class="initialism" data-testid="text">Text</span>`,
      <Text initialism testID="text">
        Text
      </Text>,
    ),
    {
      name: 'blockquote-footer',
      html: `
        <figure>
          <blockquote class="blockquote">Text</blockquote>
          <figcaption class="blockquote-footer" data-testid="footer">Footer</figcaption>
        </figure>
      `,
      element: (
        <>
          <Blockquote>
            <Text>Text</Text>
          </Blockquote>
          <Blockquote.Footer testID="footer">Footer</Blockquote.Footer>
        </>
      ),
    },
    ...(['ul', 'ol'] as const).map((tag): Case => ({
      name: tag,
      html: `
        <${tag} data-testid="list">
          <li><div data-testid="first">First</div></li>
          <li><div data-testid="second">Second</div></li>
        </${tag}>
      `,
      // The first text of an item is its marker.
      properties: { list: LIST_PROPERTIES },
      element: (
        <List ordered={tag === 'ol'} testID="list">
          <List.Item>
            <Text testID="first">First</Text>
          </List.Item>
          <List.Item>
            <Text testID="second">Second</Text>
          </List.Item>
        </List>
      ),
    })),
    {
      name: 'list-unstyled',
      html: `
        <ul class="list-unstyled" data-testid="list">
          <li data-testid="first">First</li>
          <li data-testid="second">Second</li>
        </ul>
      `,
      element: (
        <List variant="unstyled" testID="list">
          <List.Item testID="first">
            <Text>First</Text>
          </List.Item>
          <List.Item testID="second">
            <Text>Second</Text>
          </List.Item>
        </List>
      ),
    },
    {
      name: 'list-inline',
      // Spaces between the elements would be visible.
      html:
        '<ul class="list-inline" data-testid="list">' +
        '<li class="list-inline-item" data-testid="first">First</li>' +
        '<li class="list-inline-item" data-testid="second">Second</li>' +
        '</ul>',
      element: (
        <List variant="inline" testID="list">
          <List.Item testID="first">
            <Text>First</Text>
          </List.Item>
          <List.Item testID="second">
            <Text>Second</Text>
          </List.Item>
        </List>
      ),
    },
    ...[...colors, 'body-emphasis' as const].map((color): Case => ({
      ...text(
        `link-${color}`,
        `<a class="link-${color}" href="#" data-testid="text">Text</a>`,
        <Link color={color} testID="text">
          Text
        </Link>,
      ),
      states: ['hover', 'focus'],
    })),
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
