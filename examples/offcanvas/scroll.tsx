import React, { useState } from 'react';
import { Button, CloseButton, Offcanvas, Text } from 'bootstrap-rn';

export default function OffcanvasScroll() {
  const [visible, setVisible] = useState(false);

  const handleClose = () => setVisible(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>
        <Text>Show offcanvas</Text>
      </Button>
      <Offcanvas
        visible={visible}
        placement="end"
        backdrop={false}
        scroll
        onClose={handleClose}
      >
        <Offcanvas.Header>
          <Offcanvas.Title>Without backdrop</Offcanvas.Title>
          <CloseButton onPress={handleClose} aria-label="Close" />
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Text>The page can still be scrolled.</Text>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
