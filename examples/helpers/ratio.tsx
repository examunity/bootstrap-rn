import React from 'react';
import { Ratio, Text, View } from 'bootstrap-rn';

const RATIOS = ['1x1', '4x3', '16x9', '21x9'] as const;

export default function HelpersRatio() {
  return (
    <View styleName="flex-row flex-wrap gap-3">
      {RATIOS.map((ratio) => (
        <View key={ratio} style={{ width: 120 }}>
          <Ratio ratio={ratio} styleName="bg-secondary">
            <Text styleName="text-white p-2">{ratio}</Text>
          </Ratio>
        </View>
      ))}
    </View>
  );
}
