import React from 'react';
import { Button, Spinner, Text, View } from 'bootstrap-rn';

export default function SpinnerButton() {
  return (
    <View styleName="flex-row">
      <Button disabled styleName="flex-row align-items-center gap-2">
        <Spinner size="sm" color="light" />
        <Text>Loading…</Text>
      </Button>
    </View>
  );
}
