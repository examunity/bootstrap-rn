import React from 'react';
import { Text } from 'bootstrap-rn';

export default function TypographyText() {
  return (
    <>
      <Text small>Small text</Text>
      <Text mark>Marked text</Text>
      <Text bold>Bold text</Text>
      <Text italic>Italic text</Text>
      <Text styleName="text-danger">Colored text</Text>
    </>
  );
}
