import { expect, Locator, Page } from '@playwright/test';
import { UICommands } from '@utils/CommonActions';

/**
 * HomePage — Page Object for the ViMovies home/landing page.
 * Handles header navigation elements and entry points to other pages.
 * @author ViMovies Automation
 */
export class HomePage {
  private page: Page;
  private headerLogo: Locator;
  private searchButton: Locator;
  private homeTab: Locator;
  readonly landingTabMenu: Locator;
  readonly featureCarousel: Locator;
  readonly featureCarouselSlides: Locator;
  readonly activeFeatureCarouselSlide: Locator;
  readonly contentSection: Locator;
  readonly contentThumbnails: Locator;
  readonly contentPartnerSection: Locator;
  readonly contentPartnerLogos: Locator;
  private subscribeLottie: Locator;
  private subscribeIcon: Locator;
  private bingeListTab: Locator;
  private contentCard: Locator;
  private contentCardTitle: Locator;
  private clickToExploreRail: Locator;
  private sonyLIVPartner: Locator;
  private zee5Partner: Locator;
  private hotstarPartner: Locator;
  private lionsgatePlayPartner: Locator;
  private fanCodePartner: Locator;
  private timesPlayPartner: Locator;
  private aaoNxtPartner: Locator;
  private manoramaMaxPartner: Locator;
  private addaTimesPartner: Locator;
  private chaupalPartner: Locator;
  private playFlixPartner: Locator;
  private klikkPartner: Locator;
  private shemarooPartner: Locator;
  private pocketFilmsPartner: Locator;
  private yuppTVPartner: Locator;
  private nextGTVPartner: Locator;
  private atrangiiPartner: Locator;
  private shemarooMarathiBanaPartner: Locator;
  private kancchaLannkaPartner: Locator;
  private shemarooGujaratiPartner: Locator;
  private ottLivePartner: Locator;
  private ascDigitalPartner: Locator;

  constructor(page: Page) {
    this.page = page;

    this.headerLogo = page.getByAltText('header_logo').first();
    this.searchButton = page.locator('a[href="/search"]').first();
    const mainNavigation = page.getByRole('navigation', {
      name: 'Main navigation',
    });
    this.homeTab = mainNavigation.getByRole('link', {
      name: 'Home',
      exact: true,
    });
    this.landingTabMenu = mainNavigation.getByRole('link', {
      name: /^(Home|Sports|Movies|FREE(?: OTTs)?|OTTs|Web Series)$/,
    });
    this.featureCarousel = page.locator('.slick-slider:visible').filter({ has: page.locator('.slider_image:visible') }).first();
    this.featureCarouselSlides = this.featureCarousel.locator('.slick-slide:not(.slick-cloned):visible').filter({ has: page.locator('.slider_image') });
    this.activeFeatureCarouselSlide = this.featureCarousel.locator('.slick-slide.slick-current:not(.slick-cloned):visible, .slick-slide.slick-active:not(.slick-cloned):visible').filter({ has: page.locator('.slider_image') }).first();
    this.contentSection = page
      .getByRole('heading', { name: 'Continue Watching', exact: true })
      .locator('xpath=ancestor::*[.//img[@alt="display_image"]][1]');
    this.contentThumbnails = this.contentSection.locator('img[alt="display_image"]:visible');
    this.contentPartnerSection = page
      .locator('div.common_carousel')
      .filter({
        has: page.locator('span.carousel_name', {
          hasText: 'Favourite OTTs',
        }),
      })
      .first();
    this.contentPartnerLogos = this.contentPartnerSection.locator(
      'img.circle-image',
    );
    this.subscribeLottie = this.page.getByAltText('subscribe_img');
    this.subscribeIcon = this.page.getByAltText('subscribe_img');
    this.bingeListTab = this.page.getByText('Bingelist').first();
    this.contentCard = this.page.locator('img[alt="img"]').nth(1);
    this.contentCardTitle = this.contentCardTitle = this.page.locator(
    '.movie_title h5'
).first();
    this.clickToExploreRail = page
      .locator('span.carousel_name')
      .filter({ hasText: /^Favourite OTTs$/i })
      .first();
    this.sonyLIVPartner = page
      .locator('img.circle-image[src*="sonyliv-network"]')
      .first();
    this.zee5Partner = page
      .locator('img.circle-image[src*="zee5-network"]')
      .first();
    this.hotstarPartner = page
      .locator('img.circle-image[src*="hotstar-network"]')
      .first();
    this.lionsgatePlayPartner = page
      .locator('img.circle-image[src*="lionsgateplay-network"]')
      .first();
    this.fanCodePartner = page
      .locator('img.circle-image[src*="fancode-network"]')
      .first();
    this.timesPlayPartner = page
      .locator('img.circle-image[src*="timesplay-network"]')
      .first();
    this.aaoNxtPartner = page
      .locator('img.circle-image[src*="aao-nxt-network"]')
      .first();
    this.manoramaMaxPartner = page
      .locator('img.circle-image[src*="defaulticonmanoramamax2026.png"]')
      .first();
    this.addaTimesPartner = page
      .locator('img.circle-image[src*="addatimes-network"]')
      .first();
    this.chaupalPartner = page
      .locator('img.circle-image[src*="chaupal-network"]')
      .first();
    this.playFlixPartner = page
      .locator('img.circle-image[src*="play-flix-network"]')
      .first();
    this.klikkPartner = page
      .locator('img.circle-image[src*="klikk-network"]')
      .first();
    this.shemarooPartner = page
      .locator('img.circle-image[src*="shemaroo-network"]')
      .first();
    this.pocketFilmsPartner = page
      .locator('img.circle-image[src*="pocketfilms-network"]')
      .first();
    this.yuppTVPartner = page
      .locator('img.circle-image[src*="yupptv-network"]')
      .first();
    this.nextGTVPartner = page
      .locator('img.circle-image[src*="nextg-tv-network"]')
      .first();
    this.atrangiiPartner = page
      .locator('img.circle-image[src*="Atrangii_white_sq_512.png"]')
      .first();
    this.shemarooMarathiBanaPartner = page
      .locator('img.circle-image[src*="shemaroo-marathibana-network"]')
      .first();
    this.kancchaLannkaPartner = page
      .locator('img.circle-image[src*="kanccha-lannka-network"]')
      .first();
    this.shemarooGujaratiPartner = page
      .locator('img.circle-image[src*="shemaroo-gujarati-network"]')
      .first();
    this.ottLivePartner = page
      .locator('img.circle-image[src*="ottlive-network"]')
      .first();
    this.ascDigitalPartner = page
      .locator('img.circle-image[src*="asc-digital-network"]')
      .first();
  }

  /**
   * Verifies the home page has loaded by checking header logo visibility.
   * @returns {Promise<boolean>} true if header logo is visible
   */
  async verifyHomePageLoaded(): Promise<boolean> {
    await expect(
      this.headerLogo,
      'Home page header logo should be visible',
    ).toBeVisible({ timeout: 30_000 });
    await expect(
      this.featureCarousel,
      'Home page feature carousel should be ready',
    ).toBeVisible({ timeout: 30_000 });
    return true;
  }

 async verifyLandingTabMenu(): Promise<void> {
  const tabs = this.landingTabMenu;

  await expect(
    this.landingTabMenu.first(),
    'Landing screen tab menu is not visible'
  ).toBeVisible({ timeout: 15000 });

  await expect(
    tabs,
    'Landing screen tab count does not match the expected menu'
  ).toHaveCount(5);
  await this.verifyLandingTabNamesAndOrder();

  const labels = (await tabs.allTextContents()).map(label => label.trim());

  expect(
    new Set(labels).size,
    'Landing screen tab menu contains duplicate labels'
  ).toBe(5);

  for (const tab of labels) {
    await expect(
      this.page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', {
        name: tab,
        exact: true,
      }),
      `Landing tab is not visible: ${tab}`
    ).toBeVisible({ timeout: 10000 });
  }

  const selectedHome = this.page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', {
    name: 'Home',
    exact: true,
  });

  await expect(
    selectedHome,
    'Home is not the default selected landing tab'
  ).toHaveClass(/active-menu-title/);
}

  async verifyFeatureCarousel(): Promise<void> {
    await expect(this.featureCarousel, 'Feature Carousel is not attached and visible').toBeVisible({ timeout: 30000 });
    await expect.poll(
      () => this.featureCarouselSlides.count(),
      { message: 'Feature Carousel has no visible slides', timeout: 10000 },
    ).toBeGreaterThan(0);

    const hasValidContent = await this.featureCarousel.evaluate(slide => {
      const element = slide as HTMLElement;
      return Boolean(
        element.querySelector('img[src], [role="img"]') ||
        element.querySelector('h1, h2, h3, h4, h5, h6, p')?.textContent?.trim() ||
        element.querySelector('button, a')
      );
    });

    expect(hasValidContent, 'Displayed Feature Carousel slide has no image, title, or CTA').toBe(true);
  }

  async getFeatureCarouselSlideIds(): Promise<string[]> {
    await expect(this.featureCarousel, 'Feature Carousel is not visible').toBeVisible({ timeout: 30000 });
    await expect.poll(
      () => this.featureCarouselSlides.count(),
      { message: 'Feature Carousel has fewer than two configured banners', timeout: 15000 },
    ).toBeGreaterThan(1);

    return await this.featureCarouselSlides.evaluateAll(slides => slides.map((slide, index) => {
      const element = slide as HTMLElement;
      return element.getAttribute('data-index') || element.querySelector('img')?.getAttribute('src') || element.textContent?.trim() || `slide-${index}`;
    }));
  }

  async getActiveFeatureCarouselSlideId(): Promise<string> {
    await expect(this.activeFeatureCarouselSlide, 'No active Feature Carousel banner is visible').toBeVisible({ timeout: 15000 });
    return await this.activeFeatureCarouselSlide.evaluate((slide, index) => {
      const element = slide as HTMLElement;
      return element.getAttribute('data-index') || element.querySelector('img')?.getAttribute('src') || element.textContent?.trim() || `slide-${index}`;
    });
  }

  async swipeFeatureCarousel(direction: 'next' | 'previous'): Promise<void> {
    await expect(this.featureCarousel, 'Feature Carousel is not visible').toBeVisible({ timeout: 15000 });
    const box = await this.featureCarousel.boundingBox();
    if (!box) throw new Error('Feature Carousel position could not be determined for swipe');

    const y = box.y + box.height * 0.2;
    const startX = direction === 'next' ? box.x + box.width * 0.9 : box.x + box.width * 0.1;
    const endX = direction === 'next' ? box.x + box.width * 0.1 : box.x + box.width * 0.9;
    await this.page.mouse.move(startX, y);
    await this.page.mouse.down();
    await this.page.mouse.move(endX, y, { steps: 12 });
    await this.page.mouse.up();
  }

  async verifyFeatureCarouselSwipe(direction: 'next' | 'previous', expectedId: string): Promise<void> {
    await expect.poll(
      () => this.getActiveFeatureCarouselSlideId(),
      { message: `Feature Carousel did not swipe to the ${direction} banner`, timeout: 15000, intervals: [250, 500, 1000] },
    ).toBe(expectedId);
  }

  async verifyContentPartnerLogos(): Promise<void> {
    await this.scrollToClickToExploreRail();
    await this.contentPartnerSection.scrollIntoViewIfNeeded();

    await expect(
      this.contentPartnerSection,
      'Click to Explore section is not visible',
    ).toBeVisible({ timeout: 30_000 });

    await expect
      .poll(
        async () => {
          const logos = this.contentPartnerLogos;
          const count = await logos.count();

          let visibleCount = 0;

          for (let index = 0; index < count; index++) {
            if (await logos.nth(index).isVisible()) {
              visibleCount++;
            }
          }

          return visibleCount;
        },
        {
          message:
            'No visible content partner logos were loaded in Click to Explore',
          timeout: 20_000,
        },
      )
      .toBeGreaterThan(0);
  }

  async scrollToClickToExploreRail(): Promise<void> {
    for (let scrollAttempt = 0; scrollAttempt < 60; scrollAttempt++) {
      if (await this.clickToExploreRail.count() > 0) {
        await expect(
          this.clickToExploreRail,
          'Click to Explore rail should be visible on the Home page'
        ).toBeVisible({ timeout: 10000 });

        await this.clickToExploreRail.scrollIntoViewIfNeeded();
        return;
      }

      try {
        await this.page.mouse.wheel(0, 800);
      } catch (error) {
        if (
          !(error instanceof Error) ||
          !/execution context was destroyed/i.test(error.message)
        ) {
          throw error;
        }

        await this.page.waitForLoadState('domcontentloaded');
      }
      await this.page.waitForTimeout(250);
    }

    await expect(
      this.clickToExploreRail,
      'Click to Explore rail should be available on the Home page'
    ).toBeVisible({ timeout: 10000 });
    await this.clickToExploreRail.scrollIntoViewIfNeeded();
  }

  private getContentPartnerSource(partnerName: string): string {
    const sources: Record<string, string> = {
      SonyLIV: 'sonyliv-network',
      Zee5: 'zee5-network',
      Hotstar: 'hotstar-network',
      'Lionsgate Play': 'lionsgateplay-network',
      FanCode: 'fancode-network',
      'Times Play': 'timesplay-network',
      'Aao Nxt': 'aao-nxt-network',
      'Manorama Max': 'defaulticonmanoramamax2026.png',
      Addatimes: 'addatimes-network',
      Chaupal: 'chaupal-network',
      PlayFlix: 'play-flix-network',
      Klikk: 'klikk-network',
      Shemaroo: 'shemaroo-network',
      PocketFilms: 'pocketfilms-network',
      YuppTV: 'yupptv-network',
      'NEXTG TV': 'nextg-tv-network',
      Atrangii: 'Atrangii_white_sq_512.png',
      'Shemaroo Marathi Bana': 'shemaroo-marathibana-network',
      'Kanccha Lannka': 'kanccha-lannka-network',
      'Shemaroo Gujarati': 'shemaroo-gujarati-network',
      OTTLive: 'ottlive-network',
      'ASC Digital': 'asc-digital-network',
    };

    const source = sources[partnerName];
    if (!source) {
      throw new Error(`Unsupported content partner: ${partnerName}`);
    }

    return source;
  }

  private getContentPartnerSlug(partnerName: string): string {
    if (partnerName === 'NEXTG TV') {
      return 'nextg-tv';
    }

    return partnerName.toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  async clickContentPartner(partnerName: string): Promise<void> {
    const slug = this.getContentPartnerSlug(partnerName);
    await this.scrollToClickToExploreRail();

    const partnerRail = this.page
      .locator('span.carousel_name')
      .filter({ hasText: /^Favourite OTTs$/i })
      .locator('xpath=ancestor::div[contains(@class,"common_carousel")][1]')
      .first();
    const partnerHref = `/partner/${slug}`;
    const partnerLink = partnerRail.locator(`a[href="${partnerHref}"]`).first();

    await expect
      .poll(() => partnerRail.locator('a[href^="/partner/"]').count(), {
        message: 'Favourite OTTs should load its configured partner links',
        timeout: 15_000,
      })
      .toBeGreaterThan(0);

    const availablePartnerHrefs = await partnerRail
      .locator('a[href^="/partner/"]')
      .evaluateAll((links) =>
        links.map((link) => (link as HTMLAnchorElement).getAttribute('href')),
      );
    if (!availablePartnerHrefs.includes(partnerHref)) {
      throw new Error(
        `${partnerName} is missing from the loaded Favourite OTTs configuration. ` +
          `Available partner routes: ${availablePartnerHrefs.join(', ')}`,
      );
    }

    const activeSlide = partnerRail.locator('.slick-slide[aria-hidden="false"]');
    const activePartnerLink = activeSlide
      .locator(`a[href="${partnerHref}"]`)
      .first();
    const activeSlideCount = await activeSlide.count();
    const isPartnerOnActiveSlide = async () =>
      activeSlideCount > 0
        ? (await activePartnerLink.count()) > 0
        : await partnerLink.isVisible();
    const getActivePartnerHrefs = async () =>
      await activeSlide
        .locator('a[href^="/partner/"]')
        .evaluateAll((links) =>
          links.map((link) => (link as HTMLAnchorElement).getAttribute('href')),
        );
    const slideCount = await partnerRail
      .locator('.slick-slide:not(.slick-cloned)')
      .count();

    for (const direction of ['next', 'prev'] as const) {
      const arrow = partnerRail.locator(
        `button.slick-${direction}:not(.slick-disabled):visible`,
      );

      for (
        let move = 0;
        move < slideCount && !(await isPartnerOnActiveSlide());
        move++
      ) {
        if (!(await arrow.isVisible())) {
          break;
        }

        const previousHrefs = await getActivePartnerHrefs();
        await arrow.evaluate((button: HTMLButtonElement) => button.click());
        await expect
          .poll(() => getActivePartnerHrefs(), {
            message: `Favourite OTTs carousel did not advance ${direction}`,
            timeout: 5_000,
          })
          .not.toEqual(previousHrefs);
      }
    }

    await expect
      .poll(isPartnerOnActiveSlide, {
        message: `${partnerName} should be reachable in Favourite OTTs`,
        timeout: 5_000,
      })
      .toBe(true);

    await (activeSlideCount > 0 ? activePartnerLink : partnerLink).click();

    await expect
      .poll(() => new URL(this.page.url()).pathname.replace(/\/+$/, ''), {
        message: `${partnerName} content page should open at ${partnerHref}`,
        timeout: 20000,
        intervals: [250, 500, 1000],
      })
      .toBe(partnerHref);
  }

  async verifyContentPartnerPageOpened(partnerName: string): Promise<void> {
    const partnerHref = `/partner/${this.getContentPartnerSlug(partnerName)}`;
    const normalize = (value: string) =>
      value.toLowerCase().replace(/[^a-z0-9]/g, '');
    const partnerHeading = this.page.getByRole('heading').first();

    await expect
      .poll(() => new URL(this.page.url()).pathname.replace(/\/+$/, ''), {
        message: `Expected to be on ${partnerHref}`,
        timeout: 20_000,
      })
      .toBe(partnerHref);
    await expect(
      partnerHeading,
      `${partnerName} page heading should be visible`,
    ).toBeVisible({ timeout: 20_000 });
    await expect
      .poll(
        async () => normalize(await partnerHeading.innerText()),
        {
          message: `Expected the page heading to identify ${partnerName}`,
          timeout: 20_000,
        },
      )
      .toBe(normalize(partnerName));
  }

  
  /**
   * Clicks the Home tab in the navigation bar.
   */
  async clickHomeTab(): Promise<void> {
    await UICommands.genericClick(this.page, this.homeTab, false, 'Click Home tab');
  }

  /**
   * Identifies whether the current user is subscribed.
   * For subscribed users, the subscribe lottie is not shown.
   */
  async isSubscribedUser(): Promise<boolean> {
    return !(await this.subscribeLottie.isVisible().catch(() => false));
  }

  /**
   * Clicks the Search icon/button in the header to navigate to the search page.
   */
  async clickSearchIcon(): Promise<void> {
    await UICommands.genericClick(this.page, this.searchButton, false, 'Click Search icon');
    await expect(this.page).toHaveURL(/\/search/i, { timeout: 15_000 });
  }

  async clickSubscribeIcon(): Promise<void> {
    await UICommands.genericClick(this.page, this.subscribeIcon, false, 'Click Subscribe icon');
  }

  async clickBingeListTab(): Promise<void> {
    await UICommands.genericClick(this.page, this.bingeListTab, false, 'Click Bingelist tab');
  }

  async openFirstAvailableContent(): Promise<void> {
    const contentImage = this.page
      .locator(
        '.carousel_inner:visible img[alt="img"], .carousel-image:visible img[alt="img"]'
      )
      .first();

    await expect(
      contentImage,
      'At least one visible Home page content card should be available'
    ).toBeVisible({ timeout: 20000 });

    await expect(
      contentImage,
      'The first available Home page content card image should be visible'
    ).toBeVisible({ timeout: 10000 });

    await contentImage.scrollIntoViewIfNeeded();
    await contentImage.click();
  }

  async returnToPreviousScreen(): Promise<void> {
    const backButton = this.page
      .getByRole('button', { name: /^back$/i })
      .filter({ visible: true })
      .first();

    if (await backButton.count() > 0) {
      await backButton.click();
    } else {
      await this.page.goBack({ waitUntil: 'domcontentloaded' });
    }
  }

  async clickAsset(): Promise<void> {
    await UICommands.genericForceClick(this.page, this.contentCard, false, 15000, 'Click content asset');
  }

 async getSelectedContentTitle(): Promise<string> {
    await this.contentCardTitle.waitFor({
        state: 'visible',
        timeout: 15000
    });

    return (await this.contentCardTitle.innerText()).trim();
}

   async isSubscribeLottieVisible(): Promise<boolean> {
    try {
        await this.subscribeLottie.waitFor({
            state: 'visible',
            timeout: 5000
        });

        return true;
    } catch {
        return false;
    }
}

private readonly expectedLandingTabs = [
  'Home',
  'Sports',
  'Movies',
  'Web Series',
];
private readonly supportedOptionalLandingTabs = ['FREE', 'FREE OTTs', 'OTTs'];

async verifyLandingTabMenuVisible(): Promise<void> {
  await expect(
    this.landingTabMenu.first(),
    'Landing screen tab menu should be visible'
  ).toBeVisible({ timeout: 15000 });
}

async verifyLandingTabCount(): Promise<void> {
  await this.verifyLandingTabMenuVisible();

  await expect(
    this.landingTabMenu,
    'Landing screen should contain exactly five navigation links'
  ).toHaveCount(5);
}

async verifyLandingTabNamesAndOrder(): Promise<void> {
  await this.verifyLandingTabMenuVisible();

  await expect
    .poll(
      async () => {
        const labels = await this.getLandingTabLabels();
        return (
          labels.length === 5 &&
          labels[0] === this.expectedLandingTabs[0] &&
          labels[1] === this.expectedLandingTabs[1] &&
          labels[2] === this.expectedLandingTabs[2] &&
          this.supportedOptionalLandingTabs.some(
            (tabName) => tabName === labels[3],
          ) &&
          labels[4] === this.expectedLandingTabs[3]
        );
      },
      {
        message:
          'Landing links should be Home, Sports, Movies, a supported OTT tab, and Web Series',
        timeout: 10000,
      },
    )
    .toBe(true);
}

private async getLandingTabLabels(): Promise<string[]> {
  return (await this.landingTabMenu.allTextContents()).map((label) =>
    label.trim(),
  );
}

async verifyLandingTabsHaveNoDuplicates(): Promise<void> {
  await this.verifyLandingTabMenuVisible();

  const tabs = this.landingTabMenu;
  const labels = (await tabs.allTextContents())
    .map(label => label.trim())
    .filter(Boolean);

  expect(
    new Set(labels).size,
    `Landing tabs should not contain duplicate names. Displayed tabs: ${labels.join(
      ', '
    )}`
  ).toBe(labels.length);
}

async verifyAllLandingTabsVisible(): Promise<void> {
  await this.verifyLandingTabMenuVisible();
  await this.verifyLandingTabNamesAndOrder();

  for (const tabName of await this.getLandingTabLabels()) {
    const tab = this.page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: tabName, exact: true });

    await expect(
      tab,
      `${tabName} landing tab should be visible`
    ).toBeVisible({ timeout: 10000 });
  }
}

async verifyHomeTabSelectedByDefault(): Promise<void> {
  await this.verifyLandingTabMenuVisible();

  const homeTab = this.page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', {
    name: 'Home',
    exact: true,
  });

  await expect(
    homeTab,
    'Home tab should be visible'
  ).toBeVisible({ timeout: 10000 });

  await expect(
    homeTab,
    'Home tab should be selected by default'
  ).toHaveClass(/active-menu-title/);
}
 
async verifyExpectedLandingTabsDisplayed(): Promise<void> {
  await this.verifyLandingTabMenuVisible();
  await this.verifyLandingTabNamesAndOrder();

  for (const tabName of await this.getLandingTabLabels()) {
    const tab = this.page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: tabName, exact: true });

    await expect(
      tab,
      `${tabName} landing tab should be displayed`
    ).toBeVisible({ timeout: 10000 });
  }
}

async verifyLandingTabSwitching(): Promise<void> {
  await this.verifyLandingTabMenuVisible();

  const switchToTab = async (tabName: string): Promise<void> => {
    const tab = this.page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', {
        name: tabName,
        exact: true,
      });

    await expect(
      tab,
      `${tabName} tab should be visible before clicking`
    ).toBeVisible({ timeout: 10000 });

    await tab.click();

    await expect(
      tab,
      `${tabName} tab should become active after clicking`
    ).toHaveClass(/active-menu-title/, {
      timeout: 15000,
    });
  };

  await switchToTab('Sports');
  await switchToTab('Movies');
  await this.verifyLandingTabNamesAndOrder();
  await switchToTab((await this.getLandingTabLabels())[3]);
  await switchToTab('Web Series');
}

async clickClickToExploreNextArrow(): Promise<void> {
  const clickToExploreRail = this.page
    .locator('div.common_carousel')
    .filter({
      has: this.page.locator('span.carousel_name', {
        hasText: 'Favourite OTTs',
      }),
    })
    .first();

  const nextArrow = clickToExploreRail.locator(
    'button.slick-next:not(.slick-disabled)',
  );

  await expect(
    nextArrow,
    'Next arrow should be visible in the Click to Explore rail',
  ).toBeVisible({ timeout: 15_000 });

  await nextArrow.click();

  const klikkPartner = clickToExploreRail
    .locator('img.circle-image[src*="klikk-network"]')
    .first();

  await expect(
    klikkPartner,
    'Klikk content partner should be visible after clicking the Next arrow',
  ).toBeVisible({ timeout: 15_000 });
}

async clickKlikkContentPartner(): Promise<void> {
  await this.clickContentPartner('Klikk');
}
}
