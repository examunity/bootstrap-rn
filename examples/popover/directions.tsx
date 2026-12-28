import React from 'react';
import { Button, injectPopover, Text, View } from 'bootstrap-rn';

const PopoverButton = injectPopover(Button);

const PLACEMENTS = ['top', 'end', 'bottom', 'start'] as const;

export default function PopoverDirections() {
  return (
    <View
      styleName="flex-row flex-wrap justify-content-center gap-2"
      style={{ paddingVertical: 80 }}
    >
      {PLACEMENTS.map((placement) => (
        <PopoverButton
          key={placement}
          color="secondary"
          popover={{ content: <Text>Popover on {placement}</Text>, placement }}
        >
          <Text>{placement}</Text>
        </PopoverButton>
      ))}
    </View>
  );
}
