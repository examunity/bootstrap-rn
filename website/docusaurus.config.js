const { themes } = require('prism-react-renderer');
const { appUrl, baseUrl, previewUrl } = require('./constants');

const repository = 'https://github.com/examunity/bootstrap-rn';

module.exports = {
  title: 'Bootstrap RN',
  tagline: 'Bootstrap components for React Native',
  url: 'https://examunity.github.io',
  baseUrl,
  organizationName: 'examunity',
  projectName: 'bootstrap-rn',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  customFields: {
    // Use the dev server of the example app to see changes immediately.
    previewUrl: process.env.PREVIEW_URL || previewUrl,
    appUrl,
  },
  plugins: ['./plugins/library'],
  presets: [
    [
      'classic',
      {
        docs: { routeBasePath: '/', sidebarPath: './sidebars.js' },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      },
    ],
  ],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: 'Bootstrap RN',
      items: [
        // The app is not a page of the docs, so it needs a full page load.
        {
          href: `pathname://${appUrl}`,
          label: 'Example app',
          position: 'right',
        },
        { href: repository, label: 'GitHub', position: 'right' },
      ],
    },
    prism: { theme: themes.github, darkTheme: themes.dracula },
  },
};
