import React from 'react';
import { Card, Text } from 'bootstrap-rn';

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

export default function CardColors() {
  return COLORS.map((color) => (
    <Card key={color} color={color} styleName="mb-3">
      <Card.Header>
        <Text>{color}</Text>
      </Card.Header>
      <Card.Body>
        <Card.Text>The text color fits the background.</Card.Text>
      </Card.Body>
    </Card>
  ));
}
