import React from 'react';
import { Button, Container, Input, Navbar, Text, View } from 'bootstrap-rn';

export default function NavbarForm() {
  return (
    <Navbar styleName="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand>
          <Text>Navbar</Text>
        </Navbar.Brand>
        <View styleName="flex-row gap-2">
          <Input placeholder="Search" style={{ width: 140 }} />
          <Button color="success" outline>
            <Text>Search</Text>
          </Button>
        </View>
      </Container>
    </Navbar>
  );
}
