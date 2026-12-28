import React from 'react';
import { Text } from 'bootstrap-rn';

export default function InteractionsTextSelection() {
  return (
    <>
      <Text styleName="user-select-auto">This text can be selected.</Text>
      <Text styleName="user-select-all">This text is selected as a whole.</Text>
      <Text styleName="user-select-none">This text can not be selected.</Text>
    </>
  );
}
