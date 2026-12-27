---
title: Getting started
sidebar_position: 1
---

Bootstrap RN provides the components, variables and utilities of Bootstrap 5 for React Native. The same code runs on iOS, Android and web.

## Installation

```sh
npx expo install bootstrap-rn react-native-safe-area-context react-native-svg
```

For web, also install `react-dom` and `react-native-web`.

## Setup

Build a theme before the first render, and wrap your app in the `Provider`:

```tsx
import {
  Alert,
  Body,
  makeTheme,
  makeUtilities,
  PortalHost,
  Provider,
  StyleSheet,
  Text,
} from 'bootstrap-rn';

StyleSheet.build(makeTheme());

const utilities = StyleSheet.create(makeUtilities({}));

export default function App() {
  return (
    <Provider utilities={utilities}>
      <Body>
        <Alert color="success">
          <Text>It works!</Text>
        </Alert>
      </Body>
      <PortalHost />
    </Provider>
  );
}
```

- `Body` sets the background and the text color of the theme.
- `PortalHost` renders overlays such as [modals](./components/modal.mdx).
- `utilities` are the classes that you can use in `styleName`, e.g. `styleName="mb-3"`.
