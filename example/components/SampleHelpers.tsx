import React from 'react';
import {
  Heading,
  IconLink,
  Link,
  Ratio,
  Stack,
  Text,
  VerticalRule,
  View,
} from 'bootstrap-rn';
import { Path, Svg } from 'react-native-svg';
import Sample from './Sample';

const COLORS = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'light',
  'dark',
  'body-emphasis',
] as const;

const RATIOS = ['1x1', '4x3', '16x9', '21x9'] as const;

const ARROW =
  'M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8';

function SampleHelpers() {
  return (
    <>
      <Heading size={2}>Helpers</Heading>
      <Sample title="Colored links">
        <Stack direction="horizontal" styleName="gap-3 flex-wrap">
          {COLORS.map((color) => (
            <Link key={color} color={color}>
              {color}
            </Link>
          ))}
        </Stack>
      </Sample>
      <Sample title="Icon link">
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
      </Sample>
      <Sample title="Stacks and vertical rule">
        <Stack direction="horizontal" styleName="gap-3 mb-3">
          <View styleName="p-2 border">
            <Text>First item</Text>
          </View>
          <View styleName="p-2 border">
            <Text>Second item</Text>
          </View>
          <VerticalRule />
          <View styleName="p-2 border">
            <Text>Third item</Text>
          </View>
        </Stack>
        <Stack styleName="gap-2">
          <View styleName="p-2 border">
            <Text>First item</Text>
          </View>
          <View styleName="p-2 border">
            <Text>Second item</Text>
          </View>
        </Stack>
      </Sample>
      <Sample title="Ratio">
        <Stack direction="horizontal" styleName="gap-3 flex-wrap">
          {RATIOS.map((ratio) => (
            <View key={ratio} style={{ width: 120 }}>
              <Ratio ratio={ratio} styleName="bg-secondary">
                <Text styleName="text-white p-2">{ratio}</Text>
              </Ratio>
            </View>
          ))}
        </Stack>
      </Sample>
    </>
  );
}

export default SampleHelpers;
