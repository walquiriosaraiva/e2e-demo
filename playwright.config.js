const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  outputDir: './videos',
  use: {
    baseURL: 'http://localhost:4173',
    video: { mode: 'on', size: { width: 1280, height: 720 } },
    viewport: { width: 1280, height: 720 },
    launchOptions: { slowMo: 500 },
  },
  webServer: {
    command: 'npx http-server demo -p 4173 -s',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
  },
});
