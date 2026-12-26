import React from 'react';
import {
  Container,
  Dropdown,
  Nav,
  Navbar,
  Offcanvas,
  Text,
} from '../../../src';
import type { NavbarProps } from '../../../src';
import { breakpoints, getPrevious, nativeDropdownDifference } from '../helpers';
import type { Case, CaseFile } from '../types';

const variants = ['light', 'dark'] as const;

type Expand = NavbarProps['expand'];

const getClassName = (expand: Expand) => {
  if (!expand) {
    return '';
  }

  return expand === true ? 'navbar-expand' : `navbar-expand-${expand}`;
};

const navbar = (expand: Expand, viewports?: Case['viewports']): Case => ({
  name: `navbar ${getClassName(expand)}`,
  viewports,
  html: `
    <nav class="navbar ${getClassName(expand)}" data-testid="navbar">
      <div class="container" data-testid="container">
        <a class="navbar-brand" href="#" data-testid="brand">Brand</a>
        <button class="navbar-toggler" data-testid="toggler">
          <span class="navbar-toggler-icon" data-testid="icon"></span>
        </button>
        <div class="collapse show navbar-collapse" data-testid="collapse">
          <div class="navbar-nav" data-testid="nav">
            <a class="nav-link" href="#" data-testid="link">Link</a>
            <a class="nav-link active" href="#" data-testid="active">Active</a>
            <a class="nav-link disabled" data-testid="disabled">Disabled</a>
          </div>
          <div class="navbar-text" data-testid="text">Text</div>
        </div>
      </div>
    </nav>
  `,
  element: (
    <Navbar expand={expand} expanded testID="navbar">
      <Container testID="container">
        <Navbar.Brand testID="brand">
          <Text>Brand</Text>
        </Navbar.Brand>
        <Navbar.Toggler testID="toggler" />
        <Navbar.Collapse testID="collapse">
          <Nav testID="nav">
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
          <Navbar.Text testID="text">Text</Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  ),
  parts: { icon: 'toggler/0' },
});

const getVariantClassName = (variant: string) =>
  variant === 'dark' ? 'navbar-dark' : '';

const states: Case['states'] = ['hover', 'focus'];

const variant = (name: (typeof variants)[number]): Case[] => [
  {
    name: `navbar-brand (${name})`,
    states,
    html: `
      <nav class="navbar ${getVariantClassName(name)}">
        <a class="navbar-brand" href="#" data-testid="brand">Brand</a>
      </nav>
    `,
    element: (
      <Navbar variant={name}>
        <Navbar.Brand testID="brand">
          <Text>Brand</Text>
        </Navbar.Brand>
      </Navbar>
    ),
  },
  {
    name: `navbar-toggler (${name})`,
    states,
    html: `
      <nav class="navbar ${getVariantClassName(name)}">
        <button class="navbar-toggler" data-testid="toggler">
          <span class="navbar-toggler-icon" data-testid="icon"></span>
        </button>
      </nav>
    `,
    element: (
      <Navbar variant={name}>
        <Navbar.Toggler testID="toggler" />
      </Navbar>
    ),
    parts: { icon: 'toggler/0' },
  },
  ...['', 'active', 'disabled'].map((state): Case => ({
    name: `navbar-nav nav-link ${state} (${name})`,
    states: state === 'disabled' ? [] : states,
    html: `
        <nav class="navbar ${getVariantClassName(name)}">
          <div class="navbar-nav">
            <a class="nav-link ${state}" href="#" data-testid="link">Link</a>
          </div>
        </nav>
      `,
    element: (
      <Navbar variant={name}>
        <Nav>
          <Nav.Link
            active={state === 'active'}
            disabled={state === 'disabled'}
            testID="link"
          >
            <Text>Link</Text>
          </Nav.Link>
        </Nav>
      </Navbar>
    ),
  })),
  {
    name: `navbar-text (${name})`,
    html: `
      <nav class="navbar ${getVariantClassName(name)}">
        <div class="navbar-text" data-testid="text">Text</div>
      </nav>
    `,
    element: (
      <Navbar variant={name}>
        <Navbar.Text testID="text">Text</Navbar.Text>
      </Navbar>
    ),
  },
];

const dropdown = (expand: Expand, viewports?: Case['viewports']): Case => ({
  name: `navbar-nav dropdown-menu ${getClassName(expand)}`,
  viewports,
  html: `
    <nav class="navbar ${getClassName(expand)}">
      <div class="navbar-nav">
        <div class="dropdown">
          <a class="nav-link" href="#" data-testid="link">Link</a>
          <div class="dropdown-menu show" data-bs-popper="static" data-testid="menu">
            <a class="dropdown-item" href="#" data-testid="item">Item</a>
          </div>
        </div>
      </div>
    </nav>
  `,
  element: (
    <Navbar expand={expand}>
      <Nav>
        <Dropdown visible display="static">
          <Nav.Link testID="link">
            <Text>Link</Text>
          </Nav.Link>
          <Dropdown.Menu testID="menu">
            <Dropdown.Item testID="item">
              <Text>Item</Text>
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Nav>
    </Navbar>
  ),
});

const scroll = (expand: Expand, viewports?: Case['viewports']): Case => ({
  name: `navbar-nav-scroll ${getClassName(expand)}`,
  viewports,
  html: `
    <nav class="navbar ${getClassName(expand)}">
      <div class="navbar-nav navbar-nav-scroll" data-testid="nav">
        <a class="nav-link" href="#" data-testid="link">Link</a>
      </div>
    </nav>
  `,
  element: (
    <Navbar expand={expand}>
      <Nav scrollable testID="nav">
        <Nav.Link testID="link">
          <Text>Link</Text>
        </Nav.Link>
      </Nav>
    </Navbar>
  ),
});

const offcanvas = (expand: Expand, viewports?: Case['viewports']): Case => ({
  name: `navbar offcanvas ${getClassName(expand)}`,
  viewports,
  html: `
    <nav class="navbar ${getClassName(expand)}">
      <div class="offcanvas offcanvas-end" data-testid="offcanvas">
        <div class="offcanvas-header" data-testid="header">Header</div>
        <div class="offcanvas-body">
          <div class="navbar-nav" data-testid="nav">
            <a class="nav-link" href="#" data-testid="link">Link</a>
          </div>
        </div>
      </div>
    </nav>
  `,
  element: (
    <Navbar expand={expand}>
      <Offcanvas placement="end" testID="offcanvas">
        <Offcanvas.Header testID="header">
          <Text>Header</Text>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav testID="nav">
            <Nav.Link testID="link">
              <Text>Link</Text>
            </Nav.Link>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </Navbar>
  ),
});

const file: CaseFile = {
  cases: [
    navbar(undefined),
    navbar(true),
    ...breakpoints.map((breakpoint) =>
      navbar(breakpoint, [getPrevious(breakpoint), breakpoint]),
    ),
    ...variants.flatMap(variant),
    dropdown(undefined),
    dropdown(true),
    ...breakpoints.map((breakpoint) =>
      dropdown(breakpoint, [getPrevious(breakpoint), breakpoint]),
    ),
    scroll(undefined),
    scroll(true),
    ...breakpoints.map((breakpoint) =>
      scroll(breakpoint, [getPrevious(breakpoint), breakpoint]),
    ),
    offcanvas(true),
    ...breakpoints.map((breakpoint) => offcanvas(breakpoint, [breakpoint])),
  ],
  nativeDifferences: [nativeDropdownDifference],
};

export default file;
