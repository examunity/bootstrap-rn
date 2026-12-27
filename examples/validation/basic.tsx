import React, { useState } from 'react';
import { Button, Feedback, FormLabel, Input, Text } from 'bootstrap-rn';

export default function ValidationBasic() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const invalid = value === '';

  return (
    <>
      <FormLabel>
        <Text>Name</Text>
      </FormLabel>
      <Input
        value={value}
        onChangeText={setValue}
        valid={submitted && !invalid}
        invalid={submitted && invalid}
      />
      {submitted && invalid && (
        <Feedback type="invalid">Please enter a name.</Feedback>
      )}
      <Button onPress={() => setSubmitted(true)} styleName="mt-3">
        <Text>Submit</Text>
      </Button>
    </>
  );
}
