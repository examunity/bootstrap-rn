import React from 'react';
import { Badge, Button, Text, View } from 'bootstrap-rn';

export default function BadgeButton() {
  return (
    <View styleName="flex-row gap-4">
      <Button styleName="flex-row align-items-center gap-2">
        <Text>Messages</Text>
        <Badge styleName="bg-secondary">
          <Text>4</Text>
        </Badge>
      </Button>
      <View>
        <Button>
          <Text>Inbox</Text>
        </Button>
        <Badge styleName="position-absolute top-0 start-100 translate-middle rounded-pill bg-danger">
          <Text>99+</Text>
        </Badge>
      </View>
    </View>
  );
}
