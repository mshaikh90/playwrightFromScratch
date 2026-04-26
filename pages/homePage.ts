import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage.ts';

export class HomePage extends BasePage {
  // ===== Locators =====
  private readonly goldNav: Locator;
  private readonly silverNav: Locator;
  private readonly coinsNav: Locator;

  private readonly searchInput: Locator;
  private readonly searchButton: Locator;

  private readonly goldPriceWidget: Locator;
  private readonly silverPriceWidget: Locator;

  private readonly productCards: Locator;

  constructor(page: Page) {
    super(page);

    // NAVIGATION
    this.goldNav = page.getByRole('link', { name: /gold/i });
    this.silverNav = page.getByRole('link', { name: /silver/i });
    this.coinsNav = page.getByRole('link', { name: /coins/i });

    // SEARCH
    this.searchInput = page.getByPlaceholder(/search/i);
    this.searchButton = page.getByRole('button', { name: /search/i });

    // PRICE WIDGETS
    this.goldPriceWidget = page.locator('text=/gold price/i');
    this.silverPriceWidget = page.locator('text=/silver price/i');

    // PRODUCTS
    this.productCards = page.locator('[class*="product"], .product, [data-test*="product"]');
  }

  // ===== ACTIONS =====

  async open(): Promise<void> {
    await this.goto('/');
  }

  async navigateToGold(): Promise<void> {
    await this.goldNav.click();
  }

  async navigateToSilver(): Promise<void> {
    await this.silverNav.click();
  }

  async navigateToCoins(): Promise<void> {
    await this.coinsNav.click();
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  // ===== GETTERS (state exposure, not assertions) =====

  getGoldPriceWidget(): Locator {
    return this.goldPriceWidget;
  }

  getSilverPriceWidget(): Locator {
    return this.silverPriceWidget;
  }

  getProductCards(): Locator {
    return this.productCards;
  }
}