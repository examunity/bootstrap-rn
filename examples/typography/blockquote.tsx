import React from 'react';
import { Blockquote, Text } from 'bootstrap-rn';

export default function TypographyBlockquote() {
  return (
    <>
      <Blockquote>
        <Text>A quote with a source.</Text>
      </Blockquote>
      <Blockquote.Footer>Someone famous</Blockquote.Footer>
    </>
  );
}
