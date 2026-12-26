import fs from 'fs';
import path from 'path';
import type { Measurements, Mode } from './types';

const directory = path.join(__dirname, 'styles');

const getPath = (file: string, mode: Mode) =>
  path.join(directory, `${file}.${mode}.json`);

// Styles of Bootstrap measured in the browser. They are saved, so that the
// native test doesn't need a browser.
export const readStyles = (file: string, mode: Mode): Measurements | null =>
  fs.existsSync(getPath(file, mode))
    ? JSON.parse(fs.readFileSync(getPath(file, mode), 'utf8'))
    : null;

export const writeStyles = (file: string, mode: Mode, styles: Measurements) => {
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(getPath(file, mode), `${JSON.stringify(styles, null, 2)}\n`);
};

export const caseFileNames = fs
  .readdirSync(path.join(__dirname, 'cases'))
  .filter((name) => name.endsWith('.tsx'))
  .map((name) => name.slice(0, -4));
