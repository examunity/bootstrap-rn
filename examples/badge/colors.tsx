import React from 'react';
import { Badge, Text, View } from 'bootstrap-rn';

export default function BadgeColors() {
  return (
    <View styleName="flex-row flex-wrap gap-2">
      <Badge styleName="bg-primary">
        <Text>Primary</Text>
      </Badge>
      <Badge styleName="bg-secondary">
        <Text>Secondary</Text>
      </Badge>
      <Badge styleName="bg-success">
        <Text>Success</Text>
      </Badge>
      <Badge styleName="bg-danger">
        <Text>Danger</Text>
      </Badge>
      <Badge styleName="bg-warning">
        <Text styleName="text-black">Warning</Text>
      </Badge>
      <Badge styleName="bg-info">
        <Text styleName="text-black">Info</Text>
      </Badge>
      <Badge styleName="bg-light">
        <Text styleName="text-black">Light</Text>
      </Badge>
      <Badge styleName="bg-dark">
        <Text>Dark</Text>
      </Badge>
    </View>
  );
}
