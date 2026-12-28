import React, { useState } from 'react';
import { Breakpoint, Button, CloseButton, Offcanvas, Text } from 'bootstrap-rn';

export default function OffcanvasResponsive() {
  const [visible, setVisible] = useState(false);

  const handleClose = () => setVisible(false);

  return (
    <>
      <Breakpoint down="sm">
        <Button onPress={() => setVisible(true)}>
          <Text>Show offcanvas</Text>
        </Button>
      </Breakpoint>
      <Offcanvas
        visible={visible}
        placement="end"
        expand="sm"
        onClose={handleClose}
      >
        <Offcanvas.Header>
          <Offcanvas.Title>Responsive</Offcanvas.Title>
          <CloseButton onPress={handleClose} aria-label="Close" />
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Text>This content is part of the page from sm up.</Text>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
