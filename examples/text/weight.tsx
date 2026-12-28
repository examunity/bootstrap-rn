import React from 'react';
import { Text } from 'bootstrap-rn';

const WEIGHTS = ['bold', 'semibold', 'medium', 'normal', 'light'] as const;

export default function TextWeight() {
  return (
    <>
      {WEIGHTS.map((weight) => (
        <Text key={weight} styleName={`fw-${weight}`}>
          fw-{weight}
        </Text>
      ))}
      <Text styleName="fst-italic">fst-italic</Text>
      <Text styleName="font-monospace">font-monospace</Text>
    </>
  );
}
