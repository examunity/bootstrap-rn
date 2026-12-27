const APP = `import React from 'react';
import {
  makeTheme,
  makeUtilities,
  StyleSheet,
  Provider,
  Body,
  PortalHost,
  View,
} from 'bootstrap-rn';
import Example from './Example';

StyleSheet.build(makeTheme());

const utilities = StyleSheet.create(makeUtilities({}));

export default function App() {
  return (
    <Provider utilities={utilities}>
      <Body>
        <View styleName="p-3">
          <Example />
        </View>
      </Body>
      <PortalHost />
    </Provider>
  );
}
`;

type Options = {
  name: string;
  code: string;
  version: string;
  sdkVersion: string;
};

// https://github.com/expo/snack/blob/main/docs/url-query-parameters.md
export default function getSnackUrl({
  name,
  code,
  version,
  sdkVersion,
}: Options) {
  const params = {
    name: `Bootstrap RN: ${name}`,
    sdkVersion,
    dependencies: [
      `bootstrap-rn@${version}`,
      'react-native-safe-area-context',
      'react-native-svg',
    ].join(','),
    files: JSON.stringify({
      'App.tsx': { type: 'CODE', contents: APP },
      'Example.tsx': { type: 'CODE', contents: code },
    }),
  };

  const query = Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');

  return `https://snack.expo.dev/?${query}`;
}
