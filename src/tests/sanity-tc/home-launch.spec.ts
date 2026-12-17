import { type Page } from '@playwright/test';
import { test } from '../fixtures/authenticatedTest';
import { HomePage } from '@ViMovies/pageObjects/HomePage';
import { LoginPage } from '@ViMovies/pageObjects/loginPage';
import { assertToBe } from '@utils/Assertions';

const baseUrl = process.env.BASE_URL?.trim();

async function openHomePage(page: Page, homePage: HomePage): Promise<void> {
  if (!baseUrl) {
    throw new Error('BASE_URL is required for home-launch tests');
  }

  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  await assertToBe(
    page,
    await homePage.verifyHomePageLoaded(),
    true,
    'Home page is displayed after launch',
  );
}

test(
  'Subscribed user is redirected to Home page after launching ViMTV',
  { tag: ['@sanity', '@navigation', '@logged-in'] },
  async ({ page }) => {
    test.skip(!baseUrl, 'BASE_URL is required for home-launch tests');

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await test.step('Launch ViMTV and verify the Home page', async () => {
      await openHomePage(page, homePage);
    });

    await test.step('Log in and verify the Home page remains available', async () => {
      await loginPage.login();
      await assertToBe(
        page,
        await homePage.verifyHomePageLoaded(),
        true,
        'Home page is displayed after subscribed user login',
      );
    });
  },
);

test(
  'Non-subscribed user is redirected to Home page after launching ViMTV',
  { tag: ['@sanity', '@navigation'] },
  async ({ page }) => {
    test.skip(!baseUrl, 'BASE_URL is required for home-launch tests');

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await test.step('Launch ViMTV and verify the Home page', async () => {
      await openHomePage(page, homePage);
    });

    await test.step(
      'Log in as a non-subscribed user and verify the Home page',
      async () => {
        await loginPage.loginAsNonSubscribedUser();
        await assertToBe(
          page,
          await homePage.verifyHomePageLoaded(),
          true,
          'Home page is displayed after non-subscribed user login',
        );
      },
    );
  },
);
