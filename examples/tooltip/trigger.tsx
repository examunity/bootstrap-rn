import React from 'react';
import { Button, injectTooltip, Text, View } from 'bootstrap-rn';

const TooltipButton = injectTooltip(Button);

export default function TooltipTrigger() {
  return (
    <View styleName="flex-row">
      <TooltipButton
        tooltip={{
          title: 'This is a tooltip',
          placement: 'bottom',
          trigger: 'press',
        }}
      >
        <Text>Press me</Text>
      </TooltipButton>
    </View>
  );
}
