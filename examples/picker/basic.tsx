import React, { useState } from 'react';
import { Picker } from 'bootstrap-rn';

export default function PickerBasic() {
  const [sport, setSport] = useState<string | null>(null);

  return (
    <Picker
      selectedValue={sport}
      onValueChange={setSport}
      placeholder="Choose a sport"
    >
      <Picker.Item label="Football" value="football" />
      <Picker.Item label="Baseball" value="baseball" />
      <Picker.Item label="Hockey" value="hockey" />
    </Picker>
  );
}
