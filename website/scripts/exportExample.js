// Exports the example app for web to a folder of the docs.
const { spawnSync } = require('child_process');
const path = require('path');

const root = path.resolve(__dirname, '../..');

module.exports = (folder, env) => {
  const outputPath = path.join(root, 'website/static', folder);

  const result = spawnSync(
    process.execPath,
    [
      path.join(root, 'example/node_modules/expo/bin/cli'),
      'export',
      '--platform',
      'web',
      '--output-dir',
      outputPath,
    ],
    {
      cwd: path.join(root, 'example'),
      env: { ...process.env, ...env },
      stdio: 'inherit',
    },
  );

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }

  return outputPath;
};
