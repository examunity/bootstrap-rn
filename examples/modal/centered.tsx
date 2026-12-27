import React, { useState } from 'react';
import { Button, CloseButton, Modal, Text } from 'bootstrap-rn';

export default function ModalCentered() {
  const [visible, setVisible] = useState(false);

  const handleClose = () => setVisible(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>
        <Text>Show centered modal</Text>
      </Button>
      <Modal visible={visible} onClose={handleClose} size="sm" centered>
        <Modal.Header>
          <Modal.Title>Small and centered</Modal.Title>
          <CloseButton onPress={handleClose} />
        </Modal.Header>
        <Modal.Body>
          <Text>This modal is in the middle of the window.</Text>
        </Modal.Body>
      </Modal>
    </>
  );
}
