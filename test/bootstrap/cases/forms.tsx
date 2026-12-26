import React from 'react';
import {
  Checkbox,
  Feedback,
  FormCheck,
  FormLabel,
  FormText,
  Input,
  Picker,
  Radio,
  Switch,
  Text,
  View,
} from '../../../src';
import type { InputProps, PickerProps } from '../../../src';
import {
  borderRadii,
  focusRingDifference,
  nativeInputDifference,
} from '../helpers';
import type { Case, CaseFile } from '../types';

const FOCUS: Case['states'] = ['focus'];

const sizes = [undefined, 'sm', 'lg'] as const;
const validations = ['valid', 'invalid'] as const;

const input = (
  name: string,
  className: string,
  attributes: string,
  props: InputProps,
  states?: Case['states'],
): Case[] => [
  {
    name: `form-control${name}`,
    states,
    html: `<input class="form-control ${className}" value="Text" ${attributes} data-testid="input">`,
    element: <Input value="Text" {...props} testID="input" />,
  },
];

const textarea = (
  name: string,
  className: string,
  props: InputProps,
): Case => ({
  name: `textarea.form-control${name}`,
  html: `<textarea class="form-control ${className}" rows="3" data-testid="input">Text</textarea>`,
  element: <Input value="Text" multiline rows={3} {...props} testID="input" />,
});

const select = (
  name: string,
  className: string,
  attributes: string,
  props: Partial<PickerProps>,
  states?: Case['states'],
): Case => ({
  name: `form-select${name}`,
  states,
  html: `
    <select class="form-select ${className}" ${attributes} data-testid="select">
      <option selected>Text</option>
    </select>
  `,
  element: (
    <Picker selectedValue="text" {...props} testID="select">
      <Picker.Item label="Text" value="text" />
    </Picker>
  ),
});

type CheckProps = {
  disabled?: boolean;
  valid?: boolean;
  invalid?: boolean;
  reverse?: boolean;
};

const CHECKS = {
  checkbox: Checkbox,
  switch: Switch,
};

const check = (
  type: 'checkbox' | 'radio' | 'switch',
  name: string,
  className: string,
  attributes: string,
  checked: boolean,
  props: CheckProps,
  states?: Case['states'],
): Case => {
  const value = checked ? 'checked' : '';
  const validation = props.valid ? 'is-valid' : props.invalid && 'is-invalid';
  const labelElement = (
    <FormCheck.Label testID="label">
      <Text>Text</Text>
    </FormCheck.Label>
  );
  const Check = type === 'radio' ? null : CHECKS[type];

  return {
    name: `form-check[${type}]${checked ? ':checked' : ''}${name}`,
    states,
    html: `
      <div class="form-check ${type === 'switch' ? 'form-switch' : ''} ${className}">
        <input class="form-check-input ${validation || ''}" type="${
          type === 'switch' ? 'checkbox' : type
        }" ${value} ${attributes} data-testid="input" id="input">
        <label class="form-check-label" for="input" data-testid="label">Text</label>
      </div>
    `,
    element: Check ? (
      <FormCheck {...props} testID="check">
        <Check value={checked} />
        {labelElement}
      </FormCheck>
    ) : (
      <Radio.Group selectedValue={checked}>
        <FormCheck {...props} testID="check">
          <Radio value />
          {labelElement}
        </FormCheck>
      </Radio.Group>
    ),
    parts: { input: 'check/0' },
  };
};

const file: CaseFile = {
  cases: [
    ...sizes.flatMap((size) => {
      const name = size ? `-${size}` : '';

      return [
        ...input(
          name,
          size ? `form-control-${size}` : '',
          '',
          { size },
          size ? [] : FOCUS,
        ),
        textarea(name, size ? `form-control-${size}` : '', { size }),
        select(name, size ? `form-select-${size}` : '', '', { size }),
      ];
    }),
    ...input('.disabled', '', 'disabled', { disabled: true }),
    select(':focus', '', '', {}, FOCUS),
    select('.disabled', '', 'disabled', { disabled: true }),
    ...validations.flatMap((state) => [
      ...input(`.${state}`, `is-${state}`, '', { [state]: true }, FOCUS),
      select(`.${state}`, `is-${state}`, '', { [state]: true }, FOCUS),
      {
        name: `${state}-feedback`,
        html: `
          <div class="is-${state}"></div>
          <div class="${state}-feedback" data-testid="feedback">Text</div>
        `,
        element: (
          <Feedback type={state} testID="feedback">
            Text
          </Feedback>
        ),
      },
    ]),
    ...(['checkbox', 'radio', 'switch'] as const).flatMap((type) => [
      check(type, '', '', '', false, {}, FOCUS),
      check(type, '', '', '', true, {}, FOCUS),
      check(type, '.disabled', '', 'disabled', false, { disabled: true }),
      check(type, '.reverse', 'form-check-reverse', '', false, {
        reverse: true,
      }),
      ...validations.flatMap((state) => [
        check(type, `.${state}`, '', '', false, { [state]: true }, FOCUS),
        check(type, `.${state}`, '', '', true, { [state]: true }, FOCUS),
      ]),
    ]),
    {
      name: 'form-label',
      html: `<label class="form-label" data-testid="label">Text</label>`,
      inline: true,
      element: (
        <FormLabel testID="label">
          <Text>Text</Text>
        </FormLabel>
      ),
    },
    ...sizes.map((size): Case => ({
      name: `form-control-plaintext ${size ?? ''}`,
      html: `<input readonly class="form-control-plaintext ${
        size ? `form-control-${size}` : ''
      }" value="Text" data-testid="input">`,
      element: <Input plaintext size={size} value="Text" testID="input" />,
    })),
    ...sizes.map((size): Case => ({
      name: `col-form-label${size ? `-${size}` : ''}`,
      html: `<label class="col-form-label ${
        size ? `col-form-label-${size}` : ''
      }" data-testid="label">Text</label>`,
      inline: true,
      element: (
        <FormLabel column={size ?? true} testID="label">
          <Text>Text</Text>
        </FormLabel>
      ),
    })),
    {
      name: 'form-check-inline',
      html: `
        <div class="form-check form-check-inline" data-testid="check">
          <input class="form-check-input" type="checkbox">
          <label class="form-check-label">Text</label>
        </div>
      `,
      properties: { check: ['margin-right', 'margin-bottom', 'min-height'] },
      element: (
        <FormCheck inline testID="check">
          <Checkbox value={false} />
          <FormCheck.Label>
            <Text>Text</Text>
          </FormCheck.Label>
        </FormCheck>
      ),
    },
    ...validations.map((state): Case => ({
      name: `${state}-tooltip`,
      html: `
        <div style="position: relative; height: 40px">
          <div class="is-${state}"></div>
          <div class="${state}-tooltip" data-testid="tooltip">Text</div>
        </div>
      `,
      element: (
        <View style={{ height: 40 }}>
          <Feedback type={state} tooltip testID="tooltip">
            Text
          </Feedback>
        </View>
      ),
    })),
    {
      name: 'form-text',
      html: `<div class="form-text" data-testid="text">Text</div>`,
      element: <FormText testID="text">Text</FormText>,
    },
  ],
  differences: [
    { ...focusRingDifference, cases: /valid/ },
    {
      property: [
        'background-image',
        'background-position',
        'background-repeat',
        'background-size',
        'padding-right',
      ],
      cases: /^form-(control|select)\.(valid|invalid)/,
      reason: 'Validation icons are not supported.',
    },
    {
      property: ['margin-left', 'margin-right'],
      cases: /^form-check/,
      part: /^input$/,
      reason:
        'React Native has no float. The input is in a row with the label instead of the padding of the element.',
    },
    {
      property: borderRadii,
      cases: /^form-check\[radio\]/,
      part: /^input$/,
      reason: 'Not all supported React Native versions have percentage radii.',
    },
  ],
  nativeDifferences: [nativeInputDifference],
};

export default file;
