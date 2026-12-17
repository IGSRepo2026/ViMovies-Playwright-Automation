import { test } from '../fixtures/authenticatedTest';
import { launchAndLogin } from '@utils/commonFunctions';

const baseUrl = process.env.BASE_URL?.trim();

test(
  'Verify Who’s Watching Screen After Exiting Profile',
  {
    tag: ['@sanity', '@profile', '@exit-profile', '@logged-in'],
  },
  async ({ page }) => {
    test.skip(!baseUrl, 'BASE_URL is required for exit-profile coverage');

    const { loginPage } = await launchAndLogin(page, baseUrl!);

    await test.step('Exit the active profile', async () => {
      await loginPage.clickProfileIcon();
      await loginPage.verifyExitProfileOptionVisible();
      await loginPage.clickExitProfile();
    });

    await test.step('Verify Who’s Watching screen', async () => {
      await loginPage.verifyWhosWatchingScreen();
      await loginPage.verifyProfilesAreVisible();
      await loginPage.verifyAllProfilesHaveNames();
    });
  }
);