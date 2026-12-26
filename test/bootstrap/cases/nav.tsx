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

const layout = (className: string, props: NavProps): Case => ({
  name: className,
  html: `
    <nav class="nav nav-pills ${className}" data-testid="nav">
      <a class="nav-link active" href="#" data-testid="first">First</a>
      <a class="nav-link" href="#" data-testid="second">Much longer nav link</a>
    </nav>
  `,
  element: (
    <Nav variant="pills" {...props} testID="nav">
      <Nav.Link active testID="first">
        <Text>First</Text>
      </Nav.Link>
      <Nav.Link testID="second">
        <Text>Much longer nav link</Text>
      </Nav.Link>
    </Nav>
  ),
});

const file: CaseFile = {
  cases: [
    ...nav('', undefined),
    ...nav('nav-tabs', 'tabs'),
    ...nav('nav-pills', 'pills'),
    ...nav('nav-underline', 'underline'),
    layout('nav-fill', { fill: true }),
    layout('nav-justified', { justified: true }),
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
