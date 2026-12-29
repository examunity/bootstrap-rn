// Components that can be opened and closed, to test their transitions in the
// browser (see transitions.spec.ts and overlays.spec.ts).
import React, { useState } from 'react';
import {
  Accordion,
  Button,
  Collapse,
  Container,
  injectPopover,
  injectTooltip,
  Input,
  Modal,
  Navbar,
  Offcanvas,
  Progress,
  Text,
  View,
} from '../../src';
import { LONG_TEXT } from './helpers';

const content = { height: 100 };

const PopoverButton = injectPopover(Button);
const TooltipButton = injectTooltip(Button);

function ModalScene() {
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(0);

  return (
    <>
      <Button testID="toggle" onPress={() => setVisible(true)}>
        <Text>Open</Text>
      </Button>
      <Text testID="closed">{closed}</Text>
      <Modal
        visible={visible}
        // A toggle would open the modal again if it is called twice.
        onClose={() => {
          setClosed((value) => value + 1);
          setVisible((value) => !value);
        }}
        testID="element"
      >
        <Modal.Body testID="body">
          <Text>Text</Text>
        </Modal.Body>
      </Modal>
    </>
  );
}

function OffcanvasScene() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button testID="toggle" onPress={() => setVisible(true)}>
        <Text>Open</Text>
      </Button>
      <Offcanvas
        placement="start"
        visible={visible}
        onClose={() => setVisible(false)}
        testID="element"
      >
        <Text>Text</Text>
      </Offcanvas>
    </>
  );
}

function ProgressScene() {
  const [value, setValue] = useState(0);

  return (
    <>
      <Button testID="toggle" onPress={() => setValue(100)}>
        <Text>Start</Text>
      </Button>
      <Progress>
        <Progress.Bar value={value} testID="element" />
      </Progress>
    </>
  );
}

// Renders the navbar again on every change of the input.
function NavbarOffcanvasScene() {
  const [value, setValue] = useState('');

  return (
    <Navbar>
      <Container>
        <Navbar.Toggler testID="toggle" />
        <Offcanvas placement="start" testID="element">
          <Input value={value} onChangeText={setValue} testID="input" />
        </Offcanvas>
      </Container>
    </Navbar>
  );
}

const scenes: Record<string, React.ReactElement> = {
  accordion: (
    <Accordion>
      <Accordion.Item target="item">
        <Accordion.Header testID="toggle">
          <Text>Title</Text>
        </Accordion.Header>
        <Accordion.Body testID="body">
          <View style={content} />
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
  ),
  button: (
    <Button color="primary" outline testID="element">
      <Text testID="text">Button</Text>
    </Button>
  ),
  collapse: (
    <Collapse.Provider>
      <Button toggle={Collapse} testID="toggle">
        <Text>Toggle</Text>
      </Button>
      <Collapse testID="element">
        <View style={content} />
      </Collapse>
    </Collapse.Provider>
  ),
  'collapse (visible)': (
    <Collapse.Provider defaultVisible>
      <Button toggle={Collapse} testID="toggle">
        <Text>Toggle</Text>
      </Button>
      <Collapse testID="element">
        <View style={content} />
      </Collapse>
    </Collapse.Provider>
  ),
  modal: <ModalScene />,
  navbar: (
    <Navbar expand="lg">
      <Container>
        <Navbar.Toggler testID="toggle" />
        <Navbar.Collapse testID="element">
          <View style={content} />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  ),
  'navbar offcanvas': <NavbarOffcanvasScene />,
  offcanvas: <OffcanvasScene />,
  popover: (
    <PopoverButton popover={{ content: 'Text' }} testID="toggle">
      <Text>Toggle</Text>
    </PopoverButton>
  ),
  'popover (long)': (
    <PopoverButton
      popover={{ title: 'Popover title', content: <Text>{LONG_TEXT}</Text> }}
      testID="toggle"
    >
      <Text>Toggle</Text>
    </PopoverButton>
  ),
  progress: <ProgressScene />,
  tooltip: (
    <TooltipButton tooltip={{ title: 'Text' }} testID="toggle">
      <Text>Toggle</Text>
    </TooltipButton>
  ),
  'tooltip (long)': (
    <TooltipButton
      tooltip={{ title: LONG_TEXT, trigger: 'press' }}
      testID="toggle"
    >
      <Text>Toggle</Text>
    </TooltipButton>
  ),
};

export default scenes;
