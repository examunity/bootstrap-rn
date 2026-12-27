import React from 'react';
import { Button, Card, Collapse, Text } from 'bootstrap-rn';

export default function CollapseBasic() {
  return (
    <Collapse.Provider>
      <Button toggle={Collapse} styleName="mb-3">
        <Text>Toggle content</Text>
      </Button>
      <Collapse>
        <Card>
          <Card.Body>
            <Text>This content can be collapsed.</Text>
          </Card.Body>
        </Card>
      </Collapse>
    </Collapse.Provider>
  );
}
