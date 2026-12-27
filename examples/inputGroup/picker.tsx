import React, { useState } from 'react';
import { InputGroup, Picker, Text } from 'bootstrap-rn';

export default function InputGroupPicker() {
  const [sport, setSport] = useState<string | null>(null);

  return (
    <InputGroup>
      <InputGroup.Text>
        <Text>Sport</Text>
      </InputGroup.Text>
      <Picker
        selectedValue={sport}
        onValueChange={setSport}
        placeholder="Choose a sport"
      >
        <Picker.Item label="Football" value="football" />
        <Picker.Item label="Baseball" value="baseball" />
        <Picker.Item label="Hockey" value="hockey" />
      </Picker>
    </InputGroup>
  );
}
