import React from 'react';
import { Button, injectTooltip, Text, View } from 'bootstrap-rn';

const TooltipButton = injectTooltip(Button);

const PLACEMENTS = ['top', 'end', 'bottom', 'start'] as const;

export default function TooltipDirections() {
  return (
    <View styleName="flex-row flex-wrap justify-content-center gap-2 py-5">
      {PLACEMENTS.map((placement) => (
        <TooltipButton
          key={placement}
          color="secondary"
          tooltip={{ title: `Tooltip on ${placement}`, placement }}
        >
          <Text>{placement}</Text>
        </TooltipButton>
      ))}
    </View>
  );
}
