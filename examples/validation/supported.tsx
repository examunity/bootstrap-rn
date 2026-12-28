import React, { useState } from 'react';
import { Checkbox, Feedback, FormCheck, Picker, Text } from 'bootstrap-rn';

export default function ValidationSupported() {
  const [sport, setSport] = useState<string | null>(null);
  const [accepted, setAccepted] = useState(false);

  return (
    <>
      <Picker
        selectedValue={sport}
        onValueChange={setSport}
        placeholder="Choose a sport"
        valid={sport !== null}
        invalid={sport === null}
      >
        <Picker.Item label="Football" value="football" />
        <Picker.Item label="Baseball" value="baseball" />
        <Picker.Item label="Hockey" value="hockey" />
      </Picker>
      {sport === null && (
        <Feedback type="invalid">Please choose a sport.</Feedback>
      )}
      <FormCheck valid={accepted} invalid={!accepted} styleName="mt-3">
        <Checkbox value={accepted} onValueChange={setAccepted} />
        <FormCheck.Label>
          <Text>I accept the terms</Text>
        </FormCheck.Label>
      </FormCheck>
    </>
  );
}
