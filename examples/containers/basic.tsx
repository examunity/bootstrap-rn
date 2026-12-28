import React from 'react';
import { Container, Text } from 'bootstrap-rn';

export default function ContainersBasic() {
  return (
    <>
      <Container styleName="bg-body-secondary py-2 mb-3">
        <Text>Default</Text>
      </Container>
      <Container fluid="md" styleName="bg-body-secondary py-2 mb-3">
        <Text>Full width below md</Text>
      </Container>
      <Container fluid styleName="bg-body-secondary py-2">
        <Text>Always the full width</Text>
      </Container>
    </>
  );
}
