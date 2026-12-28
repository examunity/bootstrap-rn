import React, { useState } from 'react';
import { Button, CloseButton, Modal, Text } from 'bootstrap-rn';

export default function ModalStaticBackdrop() {
  const [visible, setVisible] = useState(false);

  const handleClose = () => setVisible(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>
        <Text>Show modal</Text>
      </Button>
      <Modal visible={visible} onClose={handleClose} backdrop="static">
        <Modal.Header>
          <Modal.Title>Static backdrop</Modal.Title>
          <CloseButton onPress={handleClose} aria-label="Close" />
        </Modal.Header>
        <Modal.Body>
          <Text>Pressing the backdrop does not close this modal.</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button color="secondary" onPress={handleClose}>
            <Text>Close</Text>
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
