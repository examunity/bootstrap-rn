import path from 'path';
import { build } from 'esbuild';

export const bundlePath = path.resolve(
  __dirname,
  '../../node_modules/.cache/bootstrap-rn/page.js',
);

// Bundles the cases like an app that uses react-native-web.
export default async function globalSetup() {
  await build({
    entryPoints: [path.join(__dirname, 'page.tsx')],
    outfile: bundlePath,
    bundle: true,
    format: 'iife',
    alias: { 'react-native': 'react-native-web' },
    resolveExtensions: [
      '.web.tsx',
      '.web.ts',
      '.tsx',
      '.ts',
      '.web.js',
      '.js',
      '.json',
    ],
    loader: { '.js': 'jsx' },
    define: {
      'process.env.NODE_ENV': '"development"',
      __DEV__: 'true',
      global: 'window',
    },
    logLevel: 'warning',
  });
}
