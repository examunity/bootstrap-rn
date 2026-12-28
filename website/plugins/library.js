// Provides the code of the examples and the props of the components.
const fs = require('fs');
const path = require('path');
const getProps = require('./getProps');
const pak = require('../../package.json');
const examplePak = require('../../example/package.json');

const root = path.resolve(__dirname, '../..');
const examplesPath = path.join(root, 'examples');
const docsPath = path.join(root, 'website/docs');

const getExamples = () =>
  Object.fromEntries(
    fs
      .readdirSync(examplesPath, { recursive: true })
      .filter((file) => file.endsWith('.tsx'))
      .map((file) => [
        file.replace(/\\/g, '/').replace(/\.tsx$/, ''),
        fs
          .readFileSync(path.join(examplesPath, file), 'utf8')
          .replace(/\r\n/g, '\n'),
      ]),
  );

// Folders of the examples by page, e.g. { 'components/alerts': 'alert' }. All
// examples of a page are in the same folder.
const getGroups = () =>
  Object.fromEntries(
    fs
      .readdirSync(docsPath, { recursive: true })
      .filter((file) => file.endsWith('.mdx'))
      .map((file) => [
        file.replace(/\\/g, '/').replace(/\.mdx$/, ''),
        fs
          .readFileSync(path.join(docsPath, file), 'utf8')
          .match(/<Example\s+name="([^/"]+)\//)?.[1],
      ])
      .filter(([, group]) => group),
  );

module.exports = () => ({
  name: 'library',
  getPathsToWatch: () => [
    path.join(examplesPath, '**/*.tsx').replace(/\\/g, '/'),
    path.join(root, 'src/components/**/*.tsx').replace(/\\/g, '/'),
  ],
  loadContent: () => ({
    version: pak.version,
    // Snack needs a full version, e.g. 54.0.0.
    sdkVersion: `${examplePak.dependencies.expo.match(/\d+/)[0]}.0.0`,
    examples: getExamples(),
    groups: getGroups(),
    props: getProps(root),
  }),
  contentLoaded: ({ content, actions }) => actions.setGlobalData(content),
});
