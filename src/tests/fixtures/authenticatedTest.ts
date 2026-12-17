import { existsSync } from 'node:fs';
import { test as base, expect } from '@playwright/test';
import { getAuthStorageStatePath } from '@utils/playwrightAuthState';

export { expect };

export const test = base.extend({
  context: async ({ browser, contextOptions }, use, testInfo) => {
    const usesAuthenticatedSession =
      !testInfo.tags.includes('@guest') &&
      (testInfo.tags.includes('@logged-in') ||
        testInfo.titlePath.includes('Detail Screen Tests') ||
        testInfo.titlePath.includes('Continue Watching - Navigation'));
    const authStatePath = getAuthStorageStatePath();
    const context = await browser.newContext({
      ...contextOptions,
      ...(usesAuthenticatedSession && existsSync(authStatePath)
        ? { storageState: authStatePath }
        : {}),
    });

    try {
      await use(context);
    } finally {
      await context.close();
    }
  },
});
