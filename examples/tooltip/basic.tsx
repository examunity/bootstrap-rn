import React from 'react';
import { Button, injectTooltip, Text, View } from 'bootstrap-rn';

const TooltipButton = injectTooltip(Button);

export default function TooltipBasic() {
  return (
    <View styleName="flex-row">
      <TooltipButton
        tooltip={{ title: 'This is a tooltip', placement: 'bottom' }}
      >
        <Text>Button with a tooltip</Text>
      </TooltipButton>
    </View>
  );
}
