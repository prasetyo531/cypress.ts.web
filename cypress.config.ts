import { defineConfig } from 'cypress';
import fs from 'node:fs';
import path from 'node:path';

type EnvFile = Record<string, string | number | boolean>;

const loadEnvironmentFile = (environmentName: string): EnvFile => {
  const envPath = path.resolve(
    __dirname,
    'cypress',
    'config',
    'environments',
    `${environmentName}.json`
  );

  if (!fs.existsSync(envPath)) {
    return {};
  }

  return JSON.parse(fs.readFileSync(envPath, 'utf-8')) as EnvFile;
};

export default defineConfig({
  viewportWidth: 1440,
  viewportHeight: 900,
  defaultCommandTimeout: 10000,
  requestTimeout: 20000,
  responseTimeout: 20000,
  pageLoadTimeout: 60000,
  retries: {
    runMode: 2,
    openMode: 0
  },
  reporter: 'spec',
  video: true,
  screenshotOnRunFailure: true,
  e2e: {
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    setupNodeEvents(on, config) {
      const activeEnvironment = String(config.env.environment ?? 'qa');
      const fileEnv = loadEnvironmentFile(activeEnvironment);

      config.env = {
        ...fileEnv,
        ...config.env,
        environment: activeEnvironment
      };

      config.baseUrl = String(
        config.env.baseUrl ?? 'https://www.saucedemo.com'
      );

      config.env.sessionPrefix = String(
        config.env.sessionPrefix ?? `session-${activeEnvironment}`
      );

      on('task', {
        log(message: string) {
          // Centralized node-side logging for CI debugging.
          console.log(message);
          return null;
        }
      });

      return config;
    }
  }
});
