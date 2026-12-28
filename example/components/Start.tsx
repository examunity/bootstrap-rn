import React from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import {
  Breakpoint,
  Button,
  Heading,
  Paragraph,
  Table,
  Text,
  useViewport,
} from 'bootstrap-rn';
import pak from '../../package.json';
import { useOutletContext } from '../libs/react-router';
import type { LayoutContext } from './Layout';

const platform = Platform.select({
  ios: `iOS ${Platform.Version}`,
  android: `Android (API ${Platform.Version})`,
  default: 'Web',
});

function Start() {
  const { mode, openMenu } = useOutletContext<LayoutContext>();
  const { width, height } = useWindowDimensions();
  const viewport = useViewport();

  const info = [
    ['Version', pak.version],
    ['Platform', platform],
    ['Breakpoint', viewport],
    ['Window', `${Math.round(width)} × ${Math.round(height)}`],
    ['Theme', mode],
  ];

  return (
    <>
      <Heading size={2}>Bootstrap RN</Heading>
      <Paragraph>
        This app shows the examples of the docs with the current source of the
        library. Use it to test components on iOS, Android and web.
      </Paragraph>
      {/* From this breakpoint on the menu is always visible. */}
      <Breakpoint down="md">
        <Button onPress={openMenu} styleName="mb-3">
          <Text>Browse examples</Text>
        </Button>
      </Breakpoint>
      <Table>
        <Table.Body>
          {info.map(([label, value]) => (
            <Table.Row key={label}>
              <Table.HeaderCell>
                <Text>{label}</Text>
              </Table.HeaderCell>
              <Table.Cell>
                <Text>{value}</Text>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </>
  );
}

export default Start;
