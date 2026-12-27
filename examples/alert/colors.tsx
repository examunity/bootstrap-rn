import React from 'react';
import { Alert, Text } from 'bootstrap-rn';

const COLORS = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'light',
  'dark',
] as const;

export default function AlertColors() {
  return COLORS.map((color) => (
    <Alert key={color} color={color}>
      <Text>A simple {color} alert.</Text>
    </Alert>
  ));
}
