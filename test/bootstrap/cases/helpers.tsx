import React from 'react';
import { IconLink, Ratio, Stack, Text, VerticalRule, View } from '../../../src';
import type { Case, CaseFile } from '../types';

const ratios = ['1x1', '4x3', '16x9', '21x9'] as const;

const iconLink = (hover: boolean): Case => ({
  name: hover ? 'icon-link-hover' : 'icon-link',
  inline: true,
  states: ['hover'],
  html: `
    <a class="icon-link ${hover ? 'icon-link-hover' : ''}" href="#" data-testid="link">
      Link
      <svg class="bi" data-testid="icon"></svg>
    </a>
  `,
  properties: hover ? { icon: ['transform'] } : undefined,
  skipNative: hover ? 'The transform is an array.' : undefined,
  element: (
    <IconLink hover={hover} testID="link">
      <Text>Link</Text>
      <IconLink.Icon testID="icon">
        <View />
      </IconLink.Icon>
    </IconLink>
  ),
});

const file: CaseFile = {
  cases: [
    ...ratios.map((ratio): Case => ({
      name: `ratio-${ratio}`,
      html: `
        <div class="ratio ratio-${ratio}" data-testid="ratio">
          <div data-testid="content">Text</div>
        </div>
      `,
      element: (
        <Ratio ratio={ratio} testID="ratio">
          <Text>Text</Text>
        </Ratio>
      ),
      parts: { content: 'ratio/0' },
    })),
    {
      name: 'hstack',
      html: `
        <div class="hstack gap-3" data-testid="stack">
          <div class="py-3" data-testid="first">First</div>
          <div class="vr" data-testid="rule"></div>
          <div data-testid="second">Second</div>
        </div>
      `,
      element: (
        <Stack direction="horizontal" styleName="gap-3" testID="stack">
          <View styleName="py-3" testID="first">
            <Text>First</Text>
          </View>
          <VerticalRule testID="rule" />
          <View testID="second">
            <Text>Second</Text>
          </View>
        </Stack>
      ),
    },
    {
      name: 'vstack',
      html: `
        <div class="vstack gap-3" data-testid="stack">
          <div data-testid="first">First</div>
          <div data-testid="second">Second</div>
        </div>
      `,
      element: (
        <Stack styleName="gap-3" testID="stack">
          <View testID="first">
            <Text>First</Text>
          </View>
          <View testID="second">
            <Text>Second</Text>
          </View>
        </Stack>
      ),
    },
    iconLink(false),
    iconLink(true),
  ],
};

export default file;
