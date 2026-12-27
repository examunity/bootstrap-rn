import React from 'react';
import { Feedback, Input, View } from 'bootstrap-rn';

export default function ValidationTooltip() {
  return (
    <View styleName="position-relative mb-5">
      <Input invalid />
      <Feedback type="invalid" tooltip>
        Please enter a value.
      </Feedback>
    </View>
  );
}
