import React from 'react';
import { Carousel, Heading, Text, View } from '../../../src';
import type { Case, CaseFile } from '../types';

// Bootstrap uses transparent borders for the hit area of the indicators, here it
// is a padding.
const INDICATOR_PROPERTIES = [
  'width',
  'margin-left',
  'margin-right',
  'opacity',
];

const carousel = (fade: boolean): Case => ({
  name: fade ? 'carousel-fade' : 'carousel',
  html: `
    <div class="carousel slide ${fade ? 'carousel-fade' : ''}" data-testid="carousel">
      <div class="carousel-indicators" data-testid="indicators">
        <button class="active" data-bs-target data-testid="active-indicator"></button>
        <button data-bs-target data-testid="indicator"></button>
      </div>
      <div class="carousel-inner" data-testid="inner">
        <div class="carousel-item active" data-testid="item">
          <div style="height: 300px"></div>
          <div class="carousel-caption" data-testid="caption">
            <h5 data-testid="heading">Heading</h5>
            <div data-testid="text">Text</div>
          </div>
        </div>
        <div class="carousel-item"><div style="height: 300px"></div></div>
      </div>
      <button class="carousel-control-prev" data-testid="previous">
        <span class="carousel-control-prev-icon" data-testid="previous-icon"></span>
      </button>
      <button class="carousel-control-next" data-testid="next">
        <span class="carousel-control-next-icon" data-testid="next-icon"></span>
      </button>
    </div>
  `,
  properties: {
    'active-indicator': INDICATOR_PROPERTIES,
    indicator: INDICATOR_PROPERTIES,
  },
  element: (
    <Carousel fade={fade} testID="carousel">
      <Carousel.Item testID="item">
        <View style={{ height: 300 }} />
        <Carousel.Caption testID="caption">
          <Heading size={5} testID="heading">
            Heading
          </Heading>
          <Text testID="text">Text</Text>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <View style={{ height: 300 }} />
      </Carousel.Item>
    </Carousel>
  ),
  parts: {
    inner: 'carousel/0',
    indicators: 'carousel/1',
    'active-indicator': 'carousel/1/0',
    indicator: 'carousel/1/1',
    previous: 'carousel/2',
    'previous-icon': 'carousel/2/0',
    next: 'carousel/3',
    'next-icon': 'carousel/3/0',
  },
});

const file: CaseFile = {
  cases: [carousel(false), carousel(true)],
  differences: [
    {
      property: 'background-image',
      part: /-icon$/,
      mode: 'dark',
      reason:
        'React Native has no filter to invert the icons, so $carousel-control-color is black in the dark theme.',
    },
    {
      property: 'margin-right',
      part: /^item$/,
      reason:
        'React Native has no float, so the items need no negative margin.',
    },
    {
      property: 'background-size',
      part: /-icon$/,
      reason: 'The size of the icon is the same, but not defined in percent.',
    },
  ],
};

export default file;
