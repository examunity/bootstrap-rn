import React from 'react';
import { Text, VerticalRule, View } from 'bootstrap-rn';

export default function VerticalRuleBasic() {
  return (
    <View styleName="flex-row gap-3">
      <Text>First</Text>
      <VerticalRule />
      <Text>Second</Text>
    </View>
  );
}
