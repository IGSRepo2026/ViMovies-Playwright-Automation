import { test, type Page } from '@playwright/test';
import { ActiveDevicesPage } from '@ViMovies/pageObjects/ActiveDevicesPage';
import { HomePage } from '@ViMovies/pageObjects/HomePage';
import { LoginPage } from '@ViMovies/pageObjects/loginPage';

const baseUrl = process.env.BASE_URL?.trim();

async function openActiveDevicesScreen(
  page: Page,
  homePage: HomePage,
  loginPage: LoginPage,
  activeDevicesPage: ActiveDevicesPage,
): Promise<void> {
  if (!baseUrl) {
    throw new Error('BASE_URL is not configured in the environment');
  }

  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  await homePage.verifyHomePageLoaded();
  await loginPage.login();
  await homePage.verifyHomePageLoaded();
  await loginPage.clickProfileIcon();
  await activeDevicesPage.openFromProfile();
  await activeDevicesPage.verifyScreenLoaded();
}

test(
  'Verify Logged-In Devices on Active Screen',
  {
    tag: ['@sanity', '@active-devices', '@logged-in'],
  },
  async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const activeDevicesPage = new ActiveDevicesPage(page);

    await test.step('Launch ViMTV, log in, and open Active Devices', async () => {
      await openActiveDevicesScreen(
        page,
        homePage,
        loginPage,
        activeDevicesPage,
      );
    });

    await test.step('Verify logged-in devices are displayed', async () => {
      await activeDevicesPage.verifyDevicesDisplayed();
    });
  }
);

test(
  'Verify Close Screen Functionality',
  {
    tag: ['@sanity', '@active-devices', '@logged-in'],
  },
  async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const activeDevicesPage = new ActiveDevicesPage(page);

    await test.step('Launch ViMTV, log in, and open Active Devices', async () => {
      await openActiveDevicesScreen(
        page,
        homePage,
        loginPage,
        activeDevicesPage,
      );
    });

    await test.step('Close Active Devices and verify return to Account', async () => {
      await activeDevicesPage.clickClose();
      await activeDevicesPage.verifyReturnedToAccountScreen();
    });
  }
);
