import React from 'react';
import { Button, injectPopover, Text, View } from 'bootstrap-rn';

const PopoverButton = injectPopover(Button);

export default function PopoverTrigger() {
  return (
    <View styleName="flex-row">
      <PopoverButton
        popover={{
          title: 'Popover title',
          content: <Text>This popover is shown on hover and focus.</Text>,
          placement: 'bottom',
          trigger: 'hover focus',
        }}
      >
        <Text>Hover me</Text>
      </PopoverButton>
    </View>
  );
}
