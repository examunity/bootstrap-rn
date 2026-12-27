import React, { useState } from 'react';
import { FloatingLabel, Input, Picker } from 'bootstrap-rn';

export default function FloatingLabelBasic() {
  const [sport, setSport] = useState('football');

  return (
    <>
      <FloatingLabel label="Email address" styleName="mb-3">
        <Input />
      </FloatingLabel>
      <FloatingLabel label="Name" styleName="mb-3">
        <Input defaultValue="Mark" />
      </FloatingLabel>
      <FloatingLabel label="Sport" styleName="mb-3">
        <Picker selectedValue={sport} onValueChange={setSport}>
          <Picker.Item label="Football" value="football" />
          <Picker.Item label="Baseball" value="baseball" />
          <Picker.Item label="Hockey" value="hockey" />
        </Picker>
      </FloatingLabel>
      <FloatingLabel label="Comment">
        <Input multiline style={{ height: 100 }} />
      </FloatingLabel>
    </>
  );
}
