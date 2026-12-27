import React from 'react';
import {
  Button,
  ScrollView,
  Container,
  Col,
  Row,
  ListGroup,
  Text,
  css,
  StyleSheet,
} from 'bootstrap-rn';
import { Outlet } from '../libs/react-router';
import { getTitle, groups } from './Examples';

const styles = StyleSheet.create({
  container: css`
    max-width: 960px;
    margin-vertical: 1rem;
  `,
});

type LayoutProps = {
  mode: 'light' | 'dark';
  onToggleMode: () => void;
};

function Layout({ mode, onToggleMode }: LayoutProps) {
  return (
    <ScrollView>
      <Container style={styles.container}>
        <Row>
          <Col size={12} sizeMd={4}>
            <Button
              color="secondary"
              outline
              onPress={onToggleMode}
              styleName="mb-3"
            >
              <Text>{mode === 'light' ? 'Dark theme' : 'Light theme'}</Text>
            </Button>
            <ListGroup styleName="mb-3">
              {groups.map((group) => (
                <ListGroup.ItemAction key={group} to={`/examples/${group}`}>
                  <Text>{getTitle(group)}</Text>
                </ListGroup.ItemAction>
              ))}
              <ListGroup.ItemAction to="/formik">
                <Text>Formik</Text>
              </ListGroup.ItemAction>
            </ListGroup>
          </Col>
          <Col size={12} sizeMd={8}>
            <Outlet />
          </Col>
        </Row>
      </Container>
    </ScrollView>
  );
}

export default Layout;
