import React, { useState } from 'react';
import { Checkbox, FormCheck, Text, View } from 'bootstrap-rn';

const NAMES = ['First', 'Second'];

export default function ChecksInline() {
  const [checked, setChecked] = useState(['First']);

  return (
    <View styleName="flex-row">
      {NAMES.map((name) => (
        <FormCheck inline key={name}>
          <Checkbox
            value={checked.includes(name)}
            onValueChange={(isChecked) =>
              setChecked((names) =>
                isChecked
                  ? [...names, name]
                  : names.filter((item) => item !== name),
              )
            }
          />
          <FormCheck.Label>
            <Text>{name}</Text>
          </FormCheck.Label>
        </FormCheck>
      ))}
    </View>
  );
}
