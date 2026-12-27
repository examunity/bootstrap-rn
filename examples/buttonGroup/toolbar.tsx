import React from 'react';
import { Button, ButtonGroup, ButtonToolbar, Text } from 'bootstrap-rn';

export default function ButtonGroupToolbar() {
  return (
    <ButtonToolbar>
      <ButtonGroup styleName="me-2">
        <Button>
          <Text>1</Text>
        </Button>
        <Button>
          <Text>2</Text>
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button color="secondary">
          <Text>3</Text>
        </Button>
        <Button color="secondary">
          <Text>4</Text>
        </Button>
      </ButtonGroup>
    </ButtonToolbar>
  );
}
