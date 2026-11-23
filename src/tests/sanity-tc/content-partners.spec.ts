import { test, type Page } from '@playwright/test';
import { HomePage } from '@ViMovies/pageObjects/HomePage';

const baseUrl = process.env.BASE_URL?.trim();

const contentPartners = [
  'SonyLIV',
  'Zee5',
  'Hotstar',
  'Lionsgate Play',
  'FanCode',
  'Times Play',
  'Aao Nxt',
  'Manorama Max',
  'Addatimes',
  'Chaupal',
  'PlayFlix',
  'Klikk',
  'Shemaroo',
  'PocketFilms',
  'YuppTV',
  'NEXTG TV',
  'Atrangii',
  'Shemaroo Marathi Bana',
  'Kanccha Lannka',
  'Shemaroo Gujarati',
  'OTTLive',
  'ASC Digital',
] as const;

async function openHomePage(page: Page, homePage: HomePage): Promise<void> {
  if (!baseUrl) {
    throw new Error('BASE_URL is required for content partner tests');
  }

  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  await homePage.verifyHomePageLoaded();
}

for (const partnerName of contentPartners) {
  const partnerTag = `@${partnerName.toLowerCase().replace(/\s+/g, '-')}`;

  test(
    `Verify Configured ${partnerName} Content Partner Opens Successfully`,
    {
      tag: ['@sanity', '@partners', partnerTag],
    },
    async ({ page }) => {
      test.skip(!baseUrl, 'BASE_URL is required for content partner tests');

      const homePage = new HomePage(page);

      await test.step('Launch ViMTV and verify the Home page loads', async () => {
        await openHomePage(page, homePage);
      });

      await test.step('Scroll to the Favourite OTTs rail', async () => {
        await homePage.scrollToClickToExploreRail();
      });

      await test.step(
        `Open and verify the ${partnerName} content partner page`,
        async () => {
          if (partnerName === 'Klikk') {
            await homePage.clickKlikkContentPartner();
          } else {
            await homePage.clickContentPartner(partnerName);
          }

          await homePage.verifyContentPartnerPageOpened(partnerName);
        },
      );
    },
  );
}
