import React from 'react';
import {
  Button,
  Feedback,
  FloatingLabel,
  Input,
  InputGroup,
  Picker,
  Text,
} from '../../../src';
import { nativeFloatingDifference, nativeInputDifference } from '../helpers';
import type { Case, CaseFile } from '../types';

const sizes = [undefined, 'sm', 'lg'] as const;

const group = (size: (typeof sizes)[number]): Case => ({
  name: `input-group${size ? `-${size}` : ''}`,
  html: `
    <div class="input-group ${size ? `input-group-${size}` : ''}" data-testid="group">
      <span class="input-group-text" data-testid="text">Text</span>
      <input class="form-control" value="Input" data-testid="input">
      <select class="form-select" data-testid="select"><option selected>Select</option></select>
      <button class="btn btn-primary" data-testid="button">Button</button>
    </div>
  `,
  element: (
    <InputGroup size={size} testID="group">
      <InputGroup.Text testID="text">
        <Text>Text</Text>
      </InputGroup.Text>
      <Input value="Input" testID="input" />
      <Picker selectedValue="select" testID="select">
        <Picker.Item label="Select" value="select" />
      </Picker>
      <Button testID="button">
        <Text>Button</Text>
      </Button>
    </InputGroup>
  ),
});

const file: CaseFile = {
  cases: [
    ...sizes.map(group),
    {
      name: 'input-group (first and last)',
      html: `
        <div class="input-group">
          <button class="btn btn-primary" data-testid="button">Button</button>
          <input class="form-control" value="Input" data-testid="input">
          <span class="input-group-text" data-testid="text">Text</span>
        </div>
        <div class="input-group">
          <input class="form-control" value="Input" data-testid="single">
        </div>
      `,
      element: (
        <>
          <InputGroup>
            <Button testID="button">
              <Text>Button</Text>
            </Button>
            <Input value="Input" testID="input" />
            <InputGroup.Text testID="text">
              <Text>Text</Text>
            </InputGroup.Text>
          </InputGroup>
          <InputGroup>
            <Input value="Input" testID="single" />
          </InputGroup>
        </>
      ),
    },
    {
      name: 'input-group (validation)',
      html: `
        <div class="input-group has-validation">
          <span class="input-group-text" data-testid="text">Text</span>
          <input class="form-control is-invalid" value="Input" style="background-image: none; padding-right: 12px" data-testid="input">
          <div class="invalid-feedback" data-testid="feedback">Feedback</div>
        </div>
      `,
      element: (
        <InputGroup>
          <InputGroup.Text testID="text">
            <Text>Text</Text>
          </InputGroup.Text>
          <Input value="Input" invalid testID="input" />
          <Feedback type="invalid" testID="feedback">
            Feedback
          </Feedback>
        </InputGroup>
      ),
    },
    {
      name: 'input-group (form-floating)',
      html: `
        <div class="input-group">
          <span class="input-group-text" data-testid="text">Text</span>
          <div class="form-floating" data-testid="floating">
            <input class="form-control" value="Input" placeholder="Label" data-testid="input">
            <label>Label</label>
          </div>
        </div>
      `,
      element: (
        <InputGroup>
          <InputGroup.Text testID="text">
            <Text>Text</Text>
          </InputGroup.Text>
          <FloatingLabel label="Label" testID="floating">
            <Input value="Input" testID="input" />
          </FloatingLabel>
        </InputGroup>
      ),
    },
  ],
  nativeDifferences: [nativeInputDifference, nativeFloatingDifference],
};

export default file;
