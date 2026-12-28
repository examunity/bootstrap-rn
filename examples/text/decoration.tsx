import React from 'react';
import { Link, Text } from 'bootstrap-rn';

export default function TextDecoration() {
  return (
    <>
      <Text styleName="text-decoration-underline">Underlined</Text>
      <Text styleName="text-decoration-line-through">Line through</Text>
      <Link styleName="text-decoration-none">Link without a line</Link>
    </>
  );
}
