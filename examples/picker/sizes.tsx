import React, { useState } from 'react';
import { Picker } from 'bootstrap-rn';

export default function PickerSizes() {
  const [sport, setSport] = useState('football');

  return (
    <>
      <Picker
        size="sm"
        selectedValue={sport}
        onValueChange={setSport}
        styleName="mb-3"
      >
        <Picker.Item label="Football" value="football" />
        <Picker.Item label="Baseball" value="baseball" />
        <Picker.Item label="Hockey" value="hockey" />
      </Picker>
      <Picker selectedValue={sport} onValueChange={setSport} styleName="mb-3">
        <Picker.Item label="Football" value="football" />
        <Picker.Item label="Baseball" value="baseball" />
        <Picker.Item label="Hockey" value="hockey" />
      </Picker>
      <Picker size="lg" selectedValue={sport} onValueChange={setSport}>
        <Picker.Item label="Football" value="football" />
        <Picker.Item label="Baseball" value="baseball" />
        <Picker.Item label="Hockey" value="hockey" />
      </Picker>
    </>
  );
}
