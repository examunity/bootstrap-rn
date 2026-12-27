import React from 'react';
import { IconLink, Text } from 'bootstrap-rn';
import { Path, Svg } from 'react-native-svg';

const ARROW =
  'M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8';

export default function HelpersIconLink() {
  return (
    <IconLink hover>
      <Text>Icon link</Text>
      <IconLink.Icon>
        {({ size, color }) => (
          <Svg width={size} height={size} viewBox="0 0 16 16">
            <Path fill={color} fillRule="evenodd" d={ARROW} />
          </Svg>
        )}
      </IconLink.Icon>
    </IconLink>
  );
}
