import React from 'react';
import { Input } from 'bootstrap-rn';

export default function InputSizes() {
  return (
    <>
      <Input size="sm" placeholder="Small" styleName="mb-3" />
      <Input placeholder="Default" styleName="mb-3" />
      <Input size="lg" placeholder="Large" />
    </>
  );
}
