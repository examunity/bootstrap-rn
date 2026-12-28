import React, { useState } from 'react';
import { Button, CloseButton, Modal, Paragraph, Text } from 'bootstrap-rn';

const PARAGRAPHS = Array.from({ length: 20 }, (_, index) => index + 1);

export default function ModalScrollable() {
  const [visible, setVisible] = useState(false);

  const handleClose = () => setVisible(false);

  return (
    <>
      <Button onPress={() => setVisible(true)}>
        <Text>Show long modal</Text>
      </Button>
      <Modal visible={visible} onClose={handleClose} scrollable>
        <Modal.Header>
          <Modal.Title>Scrollable</Modal.Title>
          <CloseButton onPress={handleClose} aria-label="Close" />
        </Modal.Header>
        <Modal.Body>
          {PARAGRAPHS.map((number) => (
            <Paragraph key={number}>
              Paragraph {number} of a long text, which scrolls between the
              header and the footer.
            </Paragraph>
          ))}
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
