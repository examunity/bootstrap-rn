import { registerRootComponent } from 'expo';
import { Platform } from 'react-native';

// The docs show a single example with "?example=alert/colors".
const isPreview =
  Platform.OS === 'web' &&
  new URLSearchParams(window.location.search).has('example');

// Only load one of them, because both build their own theme.
registerRootComponent(
  /* eslint-disable @typescript-eslint/no-require-imports */
  isPreview ? require('./Preview').default : require('./App').default,
  /* eslint-enable */
);
