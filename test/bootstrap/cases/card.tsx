import React from 'react';
import { Card, Nav, Text } from '../../../src';
import type { NavProps } from '../../../src';
import { colors } from '../helpers';
import type { Case, CaseFile } from '../types';

const SOURCE = {
  uri: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
};

const headerNav = (variant: NavProps['variant']): Case => ({
  name: `card-header-${variant}`,
  states: ['hover', 'focus'],
  html: `
    <div class="card">
      <div class="card-header" data-testid="header">
        <nav class="nav nav-${variant} card-header-${variant}" data-testid="nav">
          <a class="nav-link" href="#" data-testid="link">Link</a>
          <a class="nav-link active" href="#" data-testid="active">Active</a>
        </nav>
      </div>
    </div>
  `,
  element: (
    <Card>
      <Card.Header testID="header">
        <Nav variant={variant} testID="nav">
          <Nav.Link testID="link">
            <Text>Link</Text>
          </Nav.Link>
          <Nav.Link active testID="active">
            <Text>Active</Text>
          </Nav.Link>
        </Nav>
      </Card.Header>
    </Card>
  ),
});

const GROUP = ['first', 'second', 'last'];

const file: CaseFile = {
  cases: [
    {
      name: 'card',
      html: `
        <div class="card" data-testid="card">
          <div class="card-header" data-testid="header">Header</div>
          <div class="card-body" data-testid="body">Body</div>
          <div class="card-footer" data-testid="footer">Footer</div>
        </div>
      `,
      element: (
        <Card testID="card">
          <Card.Header testID="header">
            <Text>Header</Text>
          </Card.Header>
          <Card.Body testID="body">
            <Text>Body</Text>
          </Card.Body>
          <Card.Footer testID="footer">
            <Text>Footer</Text>
          </Card.Footer>
        </Card>
      ),
    },
    {
      name: 'card content',
      html: `
        <div class="card">
          <div class="card-body" data-testid="body">
            <h5 class="card-title" data-testid="title">Title</h5>
            <h6 class="card-subtitle" data-testid="subtitle">Subtitle</h6>
            <p class="card-text" data-testid="text">Text</p>
            <p class="card-text" data-testid="last">Text</p>
          </div>
        </div>
      `,
      element: (
        <Card>
          <Card.Body testID="body">
            <Card.Title testID="title">Title</Card.Title>
            <Card.Subtitle testID="subtitle">Subtitle</Card.Subtitle>
            <Card.Text testID="text">Text</Card.Text>
            <Card.Text testID="last">Text</Card.Text>
          </Card.Body>
        </Card>
      ),
    },
    {
      name: 'card images',
      html: `
        <div class="card" style="width: 200px">
          <img class="card-img-top" src="${SOURCE.uri}" style="height: 50px" data-testid="top">
          <img class="card-img-bottom" src="${SOURCE.uri}" style="height: 50px" data-testid="bottom">
        </div>
        <div class="card" style="width: 200px">
          <img class="card-img" src="${SOURCE.uri}" style="height: 50px" data-testid="image">
          <div class="card-img-overlay" data-testid="overlay">Text</div>
        </div>
      `,
      element: (
        <>
          <Card style={{ width: 200 }}>
            <Card.Image
              placement="top"
              source={SOURCE}
              style={{ height: 50 }}
              testID="top"
            />
            <Card.Image
              placement="bottom"
              source={SOURCE}
              style={{ height: 50 }}
              testID="bottom"
            />
          </Card>
          <Card style={{ width: 200 }}>
            <Card.Image source={SOURCE} style={{ height: 50 }} testID="image" />
            <Card.ImageOverlay testID="overlay">
              <Text>Text</Text>
            </Card.ImageOverlay>
          </Card>
        </>
      ),
    },
    {
      name: 'card-group',
      viewports: ['xs', 'sm'],
      html: `
        <div class="card-group" data-testid="group">
          ${GROUP.map(
            (name) => `
              <div class="card" data-testid="${name}">
                <img class="card-img-top" src="${SOURCE.uri}" style="height: 50px" data-testid="${name}-top">
                <div class="card-header" data-testid="${name}-header">Header</div>
                <div class="card-body" data-testid="${name}-body">Body</div>
                <div class="card-footer" data-testid="${name}-footer">Footer</div>
                <img class="card-img-bottom" src="${SOURCE.uri}" style="height: 50px" data-testid="${name}-bottom">
              </div>
            `,
          ).join('')}
        </div>
      `,
      element: (
        <Card.Group testID="group">
          {GROUP.map((name) => (
            <Card key={name} testID={name}>
              <Card.Image
                placement="top"
                source={SOURCE}
                style={{ height: 50 }}
                testID={`${name}-top`}
              />
              <Card.Header testID={`${name}-header`}>
                <Text>Header</Text>
              </Card.Header>
              <Card.Body testID={`${name}-body`}>
                <Text>Body</Text>
              </Card.Body>
              <Card.Footer testID={`${name}-footer`}>
                <Text>Footer</Text>
              </Card.Footer>
              <Card.Image
                placement="bottom"
                source={SOURCE}
                style={{ height: 50 }}
                testID={`${name}-bottom`}
              />
            </Card>
          ))}
        </Card.Group>
      ),
    },
    {
      name: 'card-group (caps)',
      viewports: ['xs', 'sm'],
      html: `
        <div class="card-group">
          ${GROUP.map(
            (name) => `
              <div class="card">
                <div class="card-header" data-testid="${name}-header">Header</div>
                <div class="card-footer" data-testid="${name}-footer">Footer</div>
              </div>
            `,
          ).join('')}
        </div>
      `,
      element: (
        <Card.Group>
          {GROUP.map((name) => (
            <Card key={name}>
              <Card.Header testID={`${name}-header`}>
                <Text>Header</Text>
              </Card.Header>
              <Card.Footer testID={`${name}-footer`}>
                <Text>Footer</Text>
              </Card.Footer>
            </Card>
          ))}
        </Card.Group>
      ),
    },
    headerNav('tabs'),
    headerNav('pills'),
    ...colors.map((color): Case => ({
      name: `text-bg-${color}`,
      html: `
        <div class="card text-bg-${color}" data-testid="card">
          <div class="card-body">Text</div>
        </div>
      `,
      element: (
        <Card color={color} testID="card">
          <Card.Body>
            <Text>Text</Text>
          </Card.Body>
        </Card>
      ),
    })),
  ],
  differences: [
    {
      property: 'height',
      cases: /^card-group$/,
      part: /^group$/,
      reason: 'React Native does not collapse margins.',
    },
  ],
};

export default file;
