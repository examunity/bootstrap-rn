import path from 'path';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: __dirname,
  testMatch: '*.spec.ts',
  globalSetup: path.join(__dirname, 'globalSetup.ts'),
  outputDir: path.resolve(
    __dirname,
    '../../node_modules/.cache/bootstrap-rn/results',
  ),
  fullyParallel: true,
  workers: '75%',
  reporter: 'list',
  // The saved styles are only updated on request (--update-snapshots).
  updateSnapshots: 'none',
  use: { ...devices['Desktop Chrome'] },
});
