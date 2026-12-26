import React from 'react';
import { Nav, Tab, Text } from '../../../src';
import type { NavProps } from '../../../src';
import type { Case, CaseFile } from '../types';

const STATES: Case['states'] = ['hover', 'focus'];

const nav = (className: string, variant: NavProps['variant']): Case[] => [
  {
    name: `nav ${className}`,
    states: STATES,
    html: `
      <nav class="nav ${className}">
        <a class="nav-link" href="#" data-testid="link">Link</a>
        <a class="nav-link active" href="#" data-testid="active">Active</a>
        <a class="nav-link disabled" data-testid="disabled">Disabled</a>
      </nav>
      <nav class="nav ${className}" data-testid="nav"></nav>
    `,
    element: (
      <>
        <Nav variant={variant}>
          <Nav.Link testID="link">
            <Text>Link</Text>
          </Nav.Link>
          <Nav.Link active testID="active">
            <Text>Active</Text>
          </Nav.Link>
          <Nav.Link disabled testID="disabled">
            <Text>Disabled</Text>
          </Nav.Link>
        </Nav>
        <Nav variant={variant} testID="nav" />
      </>
    ),
  },
  {
    name: `nav ${className} active`,
    states: STATES,
    html: `
      <nav class="nav ${className}">
        <a class="nav-link active" href="#" data-testid="link">Link</a>
      </nav>
    `,
    element: (
      <Nav variant={variant}>
        <Nav.Link active testID="link">
          <Text>Link</Text>
        </Nav.Link>
      </Nav>
    ),
  },
];

const file: CaseFile = {
  cases: [
    ...nav('', undefined),
    ...nav('nav-tabs', 'tabs'),
    ...nav('nav-pills', 'pills'),
    {
      name: 'tab-content',
      html: `
        <div class="tab-content" data-testid="content">
          <div class="tab-pane active" data-testid="active">Active</div>
          <div class="tab-pane" data-testid="hidden">Hidden</div>
        </div>
      `,
      element: (
        <Tab.Provider defaultActiveTarget="active">
          <Tab.Content testID="content">
            <Tab.Pane id="active" testID="active">
              <Text>Active</Text>
            </Tab.Pane>
            <Tab.Pane id="hidden" testID="hidden">
              <Text>Hidden</Text>
            </Tab.Pane>
          </Tab.Content>
        </Tab.Provider>
      ),
    },
  ],
};

export default file;
