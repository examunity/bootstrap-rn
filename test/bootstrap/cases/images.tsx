import React from 'react';
import { Figure, Image, View } from '../../../src';
import type { CaseFile } from '../types';

const SOURCE = {
  uri: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
};
const SIZE = { width: 50, height: 50 };

const file: CaseFile = {
  cases: [
    {
      name: 'img-fluid',
      html: `
        <div style="width: 40px">
          <img class="img-fluid" src="${SOURCE.uri}" style="width: 50px; height: 50px" data-testid="image">
        </div>
      `,
      element: (
        <View style={{ width: 40 }}>
          <Image fluid source={SOURCE} style={SIZE} testID="image" />
        </View>
      ),
    },
    {
      name: 'img-thumbnail',
      inline: true,
      html: `<img class="img-thumbnail" src="${SOURCE.uri}" style="width: 50px; height: 50px" data-testid="image">`,
      element: (
        <View testID="parent">
          <Image thumbnail source={SOURCE} style={SIZE} />
        </View>
      ),
      parts: { image: 'parent/0' },
    },
    {
      name: 'figure',
      inline: true,
      html: `
        <figure class="figure" data-testid="figure">
          <img class="figure-img img-fluid" src="${SOURCE.uri}" style="width: 50px; height: 50px" data-testid="image">
          <figcaption class="figure-caption" data-testid="caption">Caption</figcaption>
        </figure>
      `,
      element: (
        <Figure testID="figure">
          <Figure.Image fluid source={SOURCE} style={SIZE} testID="image" />
          <Figure.Caption testID="caption">Caption</Figure.Caption>
        </Figure>
      ),
    },
  ],
};

export default file;
