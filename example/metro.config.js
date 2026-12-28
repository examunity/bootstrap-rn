// Forked from https://github.com/GeekyAnts/NativeBase/tree/master/example

const path = require('path');

const { getDefaultConfig } = require('expo/metro-config');

const pak = require('../package.json');

const config = getDefaultConfig(__dirname);

const escape = (string) =>
  string.replace(/[|\\{}()[\]^$+*?.]/g, '\\$&').replace(/-/g, '\\x2d');

const root = path.resolve(__dirname, '..');

const modules = Object.keys({
  ...pak.peerDependencies,
});

config.projectRoot = __dirname;
config.watchFolders = [root];

// We need to make sure that only one version is loaded for peerDependencies
// So we block them at the root, and alias them to the versions in example's node_modules
config.resolver = {
  ...config.resolver,
  blockList: [
    ...[config.resolver.blockList ?? []].flat(),
    ...modules.map(
      (m) =>
        new RegExp(`^${escape(path.join(root, 'node_modules', m) + path.sep)}`),
    ),
  ],
  extraNodeModules: modules.reduce((acc, name) => {
    acc[name] = path.join(__dirname, 'node_modules', name);
    return acc;
  }, {}),
};

// The build for the docs only renders previews, so leave out the app itself to
// keep the bundle small. See website/scripts/build-previews.js.
if (process.env.PREVIEW_BASE_URL) {
  const entry = path.join(__dirname, 'index.ts');

  config.resolver.resolveRequest = (context, moduleName, platform) =>
    context.originModulePath === entry && moduleName === './App'
      ? { type: 'empty' }
      : context.resolveRequest(context, moduleName, platform);
}

module.exports = config;
