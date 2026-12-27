import React from 'react';
import { Stack, Text, VerticalRule, View } from 'bootstrap-rn';

export default function HelpersStack() {
  return (
    <>
      <Stack direction="horizontal" styleName="gap-3 mb-3">
        <View styleName="border p-2">
          <Text>First</Text>
        </View>
        <View styleName="border p-2">
          <Text>Second</Text>
        </View>
        <VerticalRule />
        <View styleName="border p-2">
          <Text>Third</Text>
        </View>
      </Stack>
      <Stack styleName="gap-2">
        <View styleName="border p-2">
          <Text>First</Text>
        </View>
        <View styleName="border p-2">
          <Text>Second</Text>
        </View>
      </Stack>
    </>
  );
}
