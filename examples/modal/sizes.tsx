import React, { useState } from 'react';
import { Button, CloseButton, Modal, Text, View } from 'bootstrap-rn';

const SIZES = ['sm', 'lg', 'xl', 'xxl'] as const;

export default function ModalSizes() {
  const [visible, setVisible] = useState(false);
  const [size, setSize] = useState<(typeof SIZES)[number]>('sm');

  const handleClose = () => setVisible(false);

  return (
    <>
      <View styleName="flex-row flex-wrap gap-2">
        {SIZES.map((name) => (
          <Button
            key={name}
            onPress={() => {
              setSize(name);
              setVisible(true);
            }}
          >
            <Text>{name}</Text>
          </Button>
        ))}
      </View>
      <Modal visible={visible} onClose={handleClose} size={size}>
        <Modal.Header>
          <Modal.Title>Size {size}</Modal.Title>
          <CloseButton onPress={handleClose} aria-label="Close" />
        </Modal.Header>
        <Modal.Body>
          <Text>The size limits the width of the modal.</Text>
        </Modal.Body>
      </Modal>
    </>
  );
}
