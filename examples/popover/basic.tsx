import React from 'react';
import { Button, injectPopover, Text, View } from 'bootstrap-rn';

const PopoverButton = injectPopover(Button);

export default function PopoverBasic() {
  return (
    <View styleName="flex-row">
      <PopoverButton
        popover={{
          title: 'Popover title',
          content: <Text>This is the content of the popover.</Text>,
          placement: 'bottom',
        }}
      >
        <Text>Toggle popover</Text>
      </PopoverButton>
    </View>
  );
}
