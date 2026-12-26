// Generates src/theme/generated from the Sass files of the installed Bootstrap
// version.
//
//   npm run generate-theme             Update the files.
//   npm run generate-theme -- --check  Fail if the files are not up to date.
const fs = require('fs');
const path = require('path');
const generate = require('./generate');

const root = path.resolve(__dirname, '../..');
const output = path.join(root, 'src/theme/generated');
const bootstrap = path.join(root, 'node_modules/bootstrap');

// Ignore line endings, as git may convert them on checkout.
const read = (file) =>
  fs.existsSync(file)
    ? fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
    : null;

async function run() {
  const files = await generate(bootstrap);
  const changed = Object.keys(files).filter(
    (name) => read(path.join(output, name)) !== files[name],
  );

  if (process.argv.includes('--check')) {
    if (changed.length > 0) {
      throw new Error(
        `Not up to date: ${changed.join(', ')}. Run "npm run generate-theme".`,
      );
    }
    return;
  }

  fs.mkdirSync(output, { recursive: true });
  changed.forEach((name) => {
    fs.writeFileSync(path.join(output, name), files[name]);
  });

  // eslint-disable-next-line no-console
  console.log(
    changed.length > 0 ? `Updated ${changed.join(', ')}.` : 'No changes.',
  );
}

run().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error.message);
  process.exitCode = 1;
});
