import { registerRootComponent } from 'expo';
import { Platform } from 'react-native';

// The docs show a single example with "?example=alert/colors".
const isPreview =
  Platform.OS === 'web' &&
  new URLSearchParams(window.location.search).has('example');

// Only load one of them, because both build their own theme.
registerRootComponent(
  /* eslint-disable global-require, @typescript-eslint/no-var-requires */
  isPreview ? require('./Preview').default : require('./App').default,
  /* eslint-enable */
);
