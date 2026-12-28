import React, { useState } from 'react';
import {
  Button,
  CloseButton,
  Container,
  Nav,
  Navbar,
  Offcanvas,
  ScrollView,
  Text,
  View,
  css,
  StyleSheet,
} from 'bootstrap-rn';
import { Outlet, useLocation } from '../libs/react-router';
import sections from './sections';

const styles = StyleSheet.create({
  main: css`
    flex: 1;
    flex-direction: row;
  `,
  // Below the breakpoint the offcanvas has its own width and border.
  sidebar: css`
    @include media-breakpoint-up(md) {
      width: 240px;
      border-right-width: $border-width;
      border-style: solid;
      border-color: $border-color;
    }
  `,
  menu: css`
    @include media-breakpoint-up(md) {
      padding: 1rem;
    }
  `,
  nav: css`
    flex-grow: 1;
  `,
  content: css`
    flex: 1;
  `,
  container: css`
    max-width: 960px;
    padding-top: 1rem;
  `,
});

type LayoutProps = {
  mode: 'light' | 'dark';
  onToggleMode: () => void;
};

export type LayoutContext = {
  mode: LayoutProps['mode'];
  openMenu: () => void;
};

function Layout({ mode, onToggleMode }: LayoutProps) {
  const { pathname } = useLocation();
  const [menuVisible, setMenuVisible] = useState(false);

  const handleClose = () => setMenuVisible(false);

  const context: LayoutContext = {
    mode,
    openMenu: () => setMenuVisible(true),
  };

  return (
    <>
      <Navbar
        expand="md"
        expanded={menuVisible}
        onToggle={() => setMenuVisible(!menuVisible)}
        styleName="bg-body-tertiary border-bottom"
      >
        <Container fluid>
          <Navbar.Brand to="/">
            <Text>Bootstrap RN</Text>
          </Navbar.Brand>
          <Button
            color="secondary"
            outline
            size="sm"
            onPress={onToggleMode}
            styleName="ms-auto me-2 me-md-0"
          >
            <Text>{mode === 'light' ? 'Dark theme' : 'Light theme'}</Text>
          </Button>
          <Navbar.Toggler />
        </Container>
      </Navbar>
      <View style={styles.main}>
        <Offcanvas
          placement="start"
          expand="md"
          visible={menuVisible}
          onClose={handleClose}
          style={styles.sidebar}
        >
          <Offcanvas.Header>
            <Offcanvas.Title>Examples</Offcanvas.Title>
            <CloseButton onPress={handleClose} aria-label="Close" />
          </Offcanvas.Header>
          <Offcanvas.Body contentContainerStyle={styles.menu}>
            <Nav variant="pills" styleName="flex-column" style={styles.nav}>
              <Nav.Link to="/" onPress={handleClose} styleName="py-1 mb-3">
                <Text>Overview</Text>
              </Nav.Link>
              {sections.map((section) => (
                <View key={section.title} styleName="mb-3">
                  <Text styleName="fw-semibold px-3 py-1">{section.title}</Text>
                  {section.groups.map(([group, title]) => (
                    <Nav.Link
                      key={group}
                      to={`/examples/${group}`}
                      onPress={handleClose}
                      styleName="py-1"
                    >
                      <Text>{title}</Text>
                    </Nav.Link>
                  ))}
                </View>
              ))}
            </Nav>
          </Offcanvas.Body>
        </Offcanvas>
        {/* The key lets every page start at the top. */}
        <ScrollView key={pathname} style={styles.content}>
          <Container fluid style={styles.container}>
            <Outlet context={context} />
          </Container>
        </ScrollView>
      </View>
    </>
  );
}

export default Layout;
