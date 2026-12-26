// The style implementation differs between native and web (*.web.ts), so there
// is one project for each of them:
// - native: *.test.ts, runs with react-native (ios by default)
// - native also compares the theme and components with Bootstrap (see test).
// - web: *.web.test.ts, resolves *.web.ts files and react-native-web

// The babel preset is configured here instead of in a babel.config.js, so that
// it doesn't affect the build or the example app.
const transform = {
  '^.+\\.(js|jsx|ts|tsx)$': [
    'babel-jest',
    {
      babelrc: false,
      configFile: false,
      presets: ['module:@react-native/babel-preset'],
    },
  ],
};

module.exports = {
  projects: [
    {
      displayName: 'native',
      preset: 'react-native',
      roots: ['<rootDir>/src', '<rootDir>/test'],
      testMatch: [
        '**/__tests__/**/*.test.{ts,tsx}',
        '<rootDir>/test/**/*.test.{ts,tsx}',
      ],
      testPathIgnorePatterns: ['/node_modules/', '\\.web\\.test\\.tsx?$'],
      transform,
      // These packages are published with untransformed code.
      transformIgnorePatterns: [
        'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@rn-primitives)/)',
      ],
      restoreMocks: true,
    },
    {
      displayName: 'web',
      roots: ['<rootDir>/src'],
      testEnvironment: 'node',
      testMatch: ['**/__tests__/**/*.web.test.{ts,tsx}'],
      moduleFileExtensions: [
        'web.ts',
        'web.tsx',
        'ts',
        'tsx',
        'js',
        'jsx',
        'json',
      ],
      // Use the same (es module) build as the internal import of
      // createCssStyle.web.ts, so that there is only one style sheet.
      moduleNameMapper: {
        '^react-native$': 'react-native-web/dist/index.js',
      },
      transform,
      transformIgnorePatterns: ['/node_modules/(?!react-native-web/)'],
      restoreMocks: true,
    },
  ],
};
