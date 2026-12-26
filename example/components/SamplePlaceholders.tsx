import React from 'react';
import {
  Heading,
  Text,
  Code,
  Container,
  Row,
  Col,
  Placeholders,
  Placeholder,
} from 'bootstrap-rn';
import Sample from './Sample';

function SamplePlaceholders() {
  return (
    <>
      <Container styleName="my-3">
        <Row>
          <Col size={12}>
            <Heading size={4}>API Placeholders</Heading>
            <Code>
              <Text color="body">import </Text>
              <Text color="primary">Placeholders </Text>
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
            <Text>Value</Text>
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

      <Heading size={2}>Placeholders</Heading>

      {([undefined, 'glow', 'wave'] as const).map((animation) => (
        <Sample key={animation ?? 'none'} title={animation ?? 'Placeholder'}>
          <Placeholders animation={animation}>
            <Placeholder size="lg" styleName="w-50" />
            <Placeholder styleName="w-75" />
            <Placeholder size="sm" styleName="w-100" />
            <Placeholder size="xs" styleName="w-25 bg-primary" />
          </Placeholders>
        </Sample>
      ))}
    </>
  );
}

export default SamplePlaceholders;
