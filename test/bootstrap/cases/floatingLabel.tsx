import React from 'react';
import { FloatingLabel, Input, Picker } from '../../../src';
import type { InputProps } from '../../../src';
import { nativeFloatingDifference, nativeInputDifference } from '../helpers';
import type { Case, CaseFile } from '../types';

const input = (
  name: string,
  className: string,
  attributes: string,
  props: InputProps,
  states?: Case['states'],
): Case => ({
  name: `form-floating${name}`,
  states,
  html: `
    <div class="form-floating" data-testid="floating">
      <input class="${className}" placeholder="Label" ${attributes} data-testid="input">
      <label data-testid="label">Label</label>
    </div>
  `,
  element: (
    <FloatingLabel label="Label" testID="floating">
      <Input {...props} testID="input" />
    </FloatingLabel>
  ),
  parts: { label: 'floating/1' },
});

const textarea = (
  name: string,
  attributes: string,
  props: InputProps,
): Case => ({
  name: `textarea.form-floating${name}`,
  html: `
    <div class="form-floating" data-testid="floating">
      <textarea class="form-control" placeholder="Label" style="height: 100px" ${attributes} data-testid="input">Text</textarea>
      <label data-testid="label" data-testid-after="background">Label</label>
    </div>
  `,
  element: (
    <FloatingLabel label="Label" testID="floating">
      <Input
        value="Text"
        multiline
        style={{ height: 100 }}
        {...props}
        testID="input"
      />
    </FloatingLabel>
  ),
  parts: { label: 'floating/1', background: 'floating/1/0' },
});

const file: CaseFile = {
  cases: [
    input('', 'form-control', '', {}, ['focus']),
    input(' (value)', 'form-control', 'value="Text"', { value: 'Text' }),
    input('.disabled', 'form-control', 'disabled', { disabled: true }),
    input(' (plaintext)', 'form-control-plaintext', 'readonly value="Text"', {
      plaintext: true,
      value: 'Text',
    }),
    textarea('', '', {}),
    textarea('.disabled', 'disabled', { disabled: true }),
    {
      name: 'form-floating (select)',
      html: `
        <div class="form-floating" data-testid="floating">
          <select class="form-select" data-testid="input"><option selected>Text</option></select>
          <label data-testid="label">Label</label>
        </div>
      `,
      element: (
        <FloatingLabel label="Label" testID="floating">
          <Picker selectedValue="text" testID="input">
            <Picker.Item label="Text" value="text" />
          </Picker>
        </FloatingLabel>
      ),
      parts: { label: 'floating/1' },
    },
  ],
  nativeDifferences: [nativeInputDifference, nativeFloatingDifference],
};

export default file;
