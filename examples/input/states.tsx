import React from 'react';
import { Input } from 'bootstrap-rn';

export default function InputStates() {
  return (
    <>
      <Input disabled value="Disabled" styleName="mb-3" />
      <Input readOnly value="Read only" styleName="mb-3" />
      <Input plaintext value="Plain text" />
    </>
  );
}
