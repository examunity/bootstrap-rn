import React from 'react';
import {
  Card,
  Heading,
  Text,
  Container,
  Row,
  Col,
  Code,
  View,
  Button,
  Nav,
  Link,
  Stack,
} from 'bootstrap-rn';
import Sample from './Sample';

// A grey pixel.
const IMAGE =
  'data:image/gif;base64,R0lGODlhAQABAPAAAISEhAAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==';

const exampleCode =
  '<>\n ' +
  ' <Card>\n ' +
  '   <Card.Header>\n ' +
  '     <Text>Card Header Text</Text>\n ' +
  '   </Card.Header>\n ' +
  '   <Card.Body>\n ' +
  '     <Text>Body Text</Text>\n ' +
  '   </Card.Body>\n ' +
  '   <Card.Footer>\n ' +
  '     <Text>Card Footer Text</Text>\n ' +
  '   </Card.Footer>\n ' +
  ' </Card>\n ' +
  '</>';

function SampleCards() {
  return (
    <>
      <Container styleName="my-3">
        <Row>
          <Col size={12}>
            <Heading size={4}>API Card</Heading>
            <Code>
              <Text color="body">import </Text>
              <Text color="primary">Card </Text>
              <Text color="body">from </Text>
              <Text color="primary">&apos;bootstrap-rn&apos;</Text>
            </Code>
          </Col>
        </Row>
      </Container>

      {/* PROPS -----------------------------------------------------  */}
      <Container styleName="mb-5">
        <Row styleName="bg-secondary">
          <Col size={6}>
            <Text>Propname</Text>
          </Col>
          <Col size={6}>
            <Text />
          </Col>
        </Row>

        <Row>
          <Col size={6}>
            <Text />
          </Col>
          <Col size={6}>
            <Text small />
          </Col>
        </Row>
      </Container>
      {/* END PROPS -----------------------------------------------------  */}

      <Card styleName="mb-3">
        <Card.Header>
          <Heading size={5} styleName="mb-0">
            Cards
          </Heading>
        </Card.Header>
        <Card.Body>
          <View styleName="flex-column ai-center">
            <Card>
              <Card.Header>
                <Text>Card Header Text</Text>
              </Card.Header>
              <Card.Body>
                <Text>Body Text</Text>
              </Card.Body>
              <Card.Footer>
                <Text>Card Footer Text</Text>
              </Card.Footer>
            </Card>
          </View>
        </Card.Body>
        <Card.Footer styleName="bg-dark">
          <Code styleName="text-warning">{exampleCode}</Code>
        </Card.Footer>
      </Card>

      <Sample title="Card content">
        <Card>
          <Card.Image
            placement="top"
            source={{ uri: IMAGE }}
            style={{ height: 120 }}
            accessibilityLabel="Placeholder"
          />
          <Card.Body>
            <Card.Title>Card title</Card.Title>
            <Card.Subtitle styleName="mb-2">Card subtitle</Card.Subtitle>
            <Card.Text>Some text of the card.</Card.Text>
            <Stack direction="horizontal" styleName="gap-3">
              <Link>Card link</Link>
              <Link>Another link</Link>
            </Stack>
          </Card.Body>
        </Card>
      </Sample>
      <Sample title="Card group">
        <Card.Group>
          {['First', 'Second', 'Third'].map((title) => (
            <Card key={title}>
              <Card.Header>
                <Text>{title}</Text>
              </Card.Header>
              <Card.Body>
                <Card.Text>
                  {title === 'First'
                    ? 'A longer text, so that the cards would have a different height.'
                    : 'Text'}
                </Card.Text>
              </Card.Body>
              <Card.Footer>
                <Text>Footer</Text>
              </Card.Footer>
            </Card>
          ))}
        </Card.Group>
      </Sample>
      <Sample title="Navigation and colors">
        <Card styleName="mb-3">
          <Card.Header>
            <Nav variant="tabs">
              <Nav.Link active>
                <Text>Active</Text>
              </Nav.Link>
              <Nav.Link>
                <Text>Link</Text>
              </Nav.Link>
            </Nav>
          </Card.Header>
          <Card.Body>
            <Button>
              <Text>Button</Text>
            </Button>
          </Card.Body>
        </Card>
        {(['primary', 'warning', 'dark'] as const).map((color) => (
          <Card key={color} color={color} styleName="mb-3">
            <Card.Header>
              <Text>{color}</Text>
            </Card.Header>
            <Card.Body>
              <Card.Title>Title</Card.Title>
              <Card.Text>Text</Card.Text>
            </Card.Body>
          </Card>
        ))}
      </Sample>
    </>
  );
}

export default SampleCards;
