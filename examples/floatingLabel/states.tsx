import React from 'react';
import { FloatingLabel, Input } from 'bootstrap-rn';

export default function FloatingLabelStates() {
  return (
    <>
      <FloatingLabel label="Disabled" styleName="mb-3">
        <Input disabled value="Value" />
      </FloatingLabel>
      <FloatingLabel label="Plain text" styleName="mb-3">
        <Input plaintext value="Value" />
      </FloatingLabel>
      <FloatingLabel label="Invalid">
        <Input invalid />
      </FloatingLabel>
    </>
  );
}
