import React, { useState } from 'react';
import { Button, CloseButton, Modal, Text } from 'bootstrap-rn';

export default function ModalBasic() {
  const [visible, setVisible] = useState(false);

  const handleClose = () => setVisible(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>
        <Text>Show modal</Text>
      </Button>
      <Modal visible={visible} onClose={handleClose}>
        <Modal.Header>
          <Modal.Title>Modal title</Modal.Title>
          <CloseButton onPress={handleClose} />
        </Modal.Header>
        <Modal.Body>
          <Text>Modal body text goes here.</Text>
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
