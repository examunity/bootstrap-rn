import React, { useState } from 'react';
import { Button, CloseButton, Offcanvas, Text, View } from 'bootstrap-rn';

const PLACEMENTS = ['start', 'end', 'top', 'bottom'] as const;

export default function OffcanvasBasic() {
  const [visible, setVisible] = useState(false);
  const [placement, setPlacement] =
    useState<(typeof PLACEMENTS)[number]>('start');

  const handleClose = () => setVisible(false);

  return (
    <>
      <View styleName="flex-row flex-wrap gap-2">
        {PLACEMENTS.map((name) => (
          <Button
            key={name}
            onPress={() => {
              setPlacement(name);
              setVisible(true);
            }}
          >
            <Text>{name}</Text>
          </Button>
        ))}
      </View>
      <Offcanvas visible={visible} placement={placement} onClose={handleClose}>
        <Offcanvas.Header>
          <Offcanvas.Title>Offcanvas</Offcanvas.Title>
          <CloseButton onPress={handleClose} />
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Text>Content of the offcanvas.</Text>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
