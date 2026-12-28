import React, { useState } from 'react';
import { Button, CloseButton, Offcanvas, Text } from 'bootstrap-rn';

export default function OffcanvasStaticBackdrop() {
  const [visible, setVisible] = useState(false);

  const handleClose = () => setVisible(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>
        <Text>Show offcanvas</Text>
      </Button>
      <Offcanvas
        visible={visible}
        placement="start"
        backdrop="static"
        onClose={handleClose}
      >
        <Offcanvas.Header>
          <Offcanvas.Title>Static backdrop</Offcanvas.Title>
          <CloseButton onPress={handleClose} aria-label="Close" />
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Text>Pressing the backdrop does not close this offcanvas.</Text>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
