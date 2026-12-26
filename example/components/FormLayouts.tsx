import React, { useState } from 'react';
import {
  Button,
  Checkbox,
  Col,
  Feedback,
  FloatingLabel,
  FormCheck,
  FormLabel,
  Heading,
  Input,
  InputGroup,
  Picker,
  Range,
  Row,
  Text,
  View,
} from 'bootstrap-rn';
import Sample from './Sample';

const COUNTRIES = ['Austria', 'Germany', 'Switzerland'];

const sizes = ['sm', undefined, 'lg'] as const;

function FormLayouts() {
  const [value, setValue] = useState(30);
  const [country, setCountry] = useState('Austria');
  const [checked, setChecked] = useState(['First']);

  const items = COUNTRIES.map((name) => (
    <Picker.Item key={name} label={name} value={name} />
  ));

  return (
    <>
      <Heading size={2}>Form layouts</Heading>
      <Sample title="Input group">
        {sizes.map((size) => (
          <InputGroup key={size ?? 'md'} size={size} styleName="mb-3">
            <InputGroup.Text>
              <Text>@</Text>
            </InputGroup.Text>
            <Input placeholder="Username" />
            <Button color="secondary" outline>
              <Text>Search</Text>
            </Button>
          </InputGroup>
        ))}
        <InputGroup styleName="mb-3">
          <InputGroup.Text>
            <Text>Country</Text>
          </InputGroup.Text>
          <Picker selectedValue={country} onValueChange={setCountry}>
            {items}
          </Picker>
        </InputGroup>
        <InputGroup>
          <InputGroup.Text>
            <Text>https://</Text>
          </InputGroup.Text>
          <Input placeholder="Website" invalid />
          <Feedback type="invalid">Please enter a website.</Feedback>
        </InputGroup>
      </Sample>
      <Sample title="Floating labels">
        <FloatingLabel label="Email address" styleName="mb-3">
          <Input />
        </FloatingLabel>
        <FloatingLabel label="Name" styleName="mb-3">
          <Input defaultValue="Mark" />
        </FloatingLabel>
        <FloatingLabel label="Disabled" styleName="mb-3">
          <Input defaultValue="Mark" disabled />
        </FloatingLabel>
        <FloatingLabel label="Country" styleName="mb-3">
          <Picker selectedValue={country} onValueChange={setCountry}>
            {items}
          </Picker>
        </FloatingLabel>
        <FloatingLabel label="Comment">
          <Input multiline defaultValue="Text" style={{ height: 100 }} />
        </FloatingLabel>
      </Sample>
      <Sample title="Range">
        <Text>{`Value: ${value}`}</Text>
        <Range
          value={value}
          onValueChange={setValue}
          step={5}
          aria-label="Value"
          testID="range"
        />
        <Range disabled aria-label="Disabled" />
      </Sample>
      <Sample title="Horizontal form">
        <Row styleName="mb-3">
          <Col size={3}>
            <FormLabel column>
              <Text>Email</Text>
            </FormLabel>
          </Col>
          <Col size={9}>
            <Input plaintext value="email@example.com" />
          </Col>
        </Row>
        <Row>
          <Col size={3}>
            <FormLabel column>
              <Text>Password</Text>
            </FormLabel>
          </Col>
          <Col size={9}>
            <Input secureTextEntry />
          </Col>
        </Row>
      </Sample>
      <Sample title="Inline checks">
        <View styleName="flex-row">
          {['First', 'Second'].map((name) => (
            <FormCheck inline key={name}>
              <Checkbox
                value={checked.includes(name)}
                onValueChange={(isChecked) =>
                  setChecked((names) =>
                    isChecked
                      ? [...names, name]
                      : names.filter((item) => item !== name),
                  )
                }
              />
              <FormCheck.Label>
                <Text>{name}</Text>
              </FormCheck.Label>
            </FormCheck>
          ))}
        </View>
      </Sample>
      <Sample title="Validation tooltip">
        <View styleName="mb-5">
          <Input invalid />
          <Feedback type="invalid" tooltip>
            Please enter a value.
          </Feedback>
        </View>
      </Sample>
    </>
  );
}

export default FormLayouts;
