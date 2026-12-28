import React from 'react';
import { Text } from 'bootstrap-rn';

export default function DisplayBasic() {
  return (
    <>
      <Text styleName="d-sm-none">Only below sm</Text>
      <Text styleName="d-none d-sm-flex">Only from sm up</Text>
    </>
  );
}
