import React from 'react';
import { Picker } from 'bootstrap-rn';

export default function PickerDisabled() {
  return (
    <Picker disabled selectedValue="football">
      <Picker.Item label="Football" value="football" />
      <Picker.Item label="Baseball" value="baseball" />
      <Picker.Item label="Hockey" value="hockey" />
    </Picker>
  );
}
