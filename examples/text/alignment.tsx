import React from 'react';
import { Text } from 'bootstrap-rn';

export default function TextAlignment() {
  return (
    <>
      <Text styleName="text-start">Start</Text>
      <Text styleName="text-center">Center</Text>
      <Text styleName="text-end">End</Text>
      <Text styleName="text-sm-end">End from sm</Text>
    </>
  );
}
