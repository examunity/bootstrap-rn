import React from 'react';
import { CloseButton, Modal, Text } from '../../../src';
import type { ModalProps } from '../../../src';
import {
  borderColors,
  breakpoints,
  closeDifference,
  getPrevious,
  sides,
} from '../helpers';
import type { Case, CaseFile } from '../types';

const modal = (
  name: string,
  className: string,
  props: Partial<ModalProps>,
  viewports?: Case['viewports'],
): Case => ({
  name,
  viewports,
  html: `
    <div class="modal-backdrop show" data-testid="backdrop"></div>
    <div class="modal show" style="display: block" data-testid="modal">
      <div class="modal-dialog ${className}" data-testid="dialog">
        <div class="modal-content" data-testid="content">
          <div class="modal-header" data-testid="header">
            <h1 class="modal-title fs-5" data-testid="title">Title</h1>
            <button class="btn-close" data-testid="close"></button>
          </div>
          <div class="modal-body" data-testid="body">Body</div>
          <div class="modal-footer" data-testid="footer"><span data-testid="text">Text</span></div>
        </div>
      </div>
    </div>
  `,
  element: (
    <Modal visible {...props} testID="modal">
      <Modal.Header testID="header">
        <Modal.Title testID="title">Title</Modal.Title>
        <CloseButton testID="close" />
      </Modal.Header>
      <Modal.Body testID="body">
        <Text>Body</Text>
      </Modal.Body>
      <Modal.Footer testID="footer">
        <Text testID="text">Text</Text>
      </Modal.Footer>
    </Modal>
  ),
  nativeParts: {
    backdrop: 'modal/-1',
    dialog: props.scrollable ? 'modal/1' : 'modal/0/1',
    content: props.scrollable ? 'modal/1/0' : 'modal/0/1/0',
  },
  parts: {
    backdrop: 'modal/-1/-1',
    dialog: props.scrollable ? 'modal/0' : 'modal/0/0',
    content: props.scrollable ? 'modal/0/0' : 'modal/0/0/0',
  },
});

const file: CaseFile = {
  cases: [
    modal('modal', '', {}, ['xs', 'sm', 'xl']),
    modal('modal-sm', 'modal-sm', { size: 'sm' }, ['xs', 'sm']),
    modal('modal-lg', 'modal-lg', { size: 'lg' }, ['md', 'lg']),
    modal('modal-xl', 'modal-xl', { size: 'xl' }, ['md', 'lg', 'xl']),
    modal('modal-xxl', 'modal-xxl', { size: 'xxl' }, ['lg', 'xl', 'xxl']),
    modal('modal-fullscreen', 'modal-fullscreen', { fullscreen: true }),
    ...breakpoints.map((breakpoint) =>
      modal(
        `modal-fullscreen-${breakpoint}-down`,
        `modal-fullscreen-${breakpoint}-down`,
        { fullscreen: `${breakpoint}-down` },
        [getPrevious(breakpoint), breakpoint],
      ),
    ),
    modal('modal-dialog-centered', 'modal-dialog-centered', { centered: true }),
    modal('modal-dialog-scrollable', 'modal-dialog-scrollable', {
      scrollable: true,
    }),
  ],
  differences: [
    closeDifference,
    {
      property: borderColors,
      part: /^content$/,
      mode: 'light',
      reason:
        'React Native has no background-clip, so the border is darker instead of transparent to the backdrop.',
    },
    {
      property: sides.flatMap((side) => [`padding-${side}`, `margin-${side}`]),
      part: /^(footer|text)$/,
      reason:
        'The space between the elements of the footer is a gap instead of margins.',
    },
    {
      property: ['height', 'y'],
      cases: /^modal-dialog-(centered|scrollable)$/,
      part: /^dialog$/,
      reason: 'The dialog is aligned by its parent.',
    },
    {
      property: sides.map((side) => `padding-${side}`),
      cases: /^modal-dialog-scrollable$/,
      part: /^body$/,
      reason: 'The padding is set on the content of the ScrollView.',
    },
  ],
};

export default file;
