import React, { useState } from 'react';
import { FormLabel, FormText, Input, Text } from 'bootstrap-rn';

export default function InputBasic() {
  const [value, setValue] = useState('');

  return (
    <>
      <FormLabel htmlFor="email">
        <Text>Email address</Text>
      </FormLabel>
      <Input
        id="email"
        value={value}
        onChangeText={setValue}
        placeholder="name@example.com"
      />
      <FormText>We never share your email address.</FormText>
    </>
  );
}
