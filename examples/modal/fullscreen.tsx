import React, { useState } from 'react';
import { Button, CloseButton, Modal, Text } from 'bootstrap-rn';

export default function ModalFullscreen() {
  const [visible, setVisible] = useState(false);

  const handleClose = () => setVisible(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>
        <Text>Show fullscreen modal</Text>
      </Button>
      <Modal visible={visible} onClose={handleClose} fullscreen="sm-down">
        <Modal.Header>
          <Modal.Title>Fullscreen below sm</Modal.Title>
          <CloseButton onPress={handleClose} />
        </Modal.Header>
        <Modal.Body>
          <Text>This modal covers the whole window on small screens.</Text>
        </Modal.Body>
      </Modal>
    </>
  );
}
