import React from 'react';
import { Nav, Tab, Text } from 'bootstrap-rn';

export default function NavTabContent() {
  return (
    <Tab.Provider defaultActiveTarget="home">
      <Nav variant="tabs">
        <Nav.Link toggle={Tab} target="home">
          <Text>Home</Text>
        </Nav.Link>
        <Nav.Link toggle={Tab} target="messages">
          <Text>Messages</Text>
        </Nav.Link>
      </Nav>
      <Tab.Content styleName="p-3">
        <Tab.Pane id="home">
          <Text>Content of the home tab.</Text>
        </Tab.Pane>
        <Tab.Pane id="messages">
          <Text>Content of the messages tab.</Text>
        </Tab.Pane>
      </Tab.Content>
    </Tab.Provider>
  );
}
