import React from 'react';
import { Text } from 'bootstrap-rn';

export default function TextTransform() {
  return (
    <>
      <Text styleName="text-lowercase">LOWERCASED text</Text>
      <Text styleName="text-uppercase">Uppercased text</Text>
      <Text styleName="text-capitalize">capitalized text</Text>
    </>
  );
}
