import { Page, Locator } from '@playwright/test';

export class SportsbookPage {
  private page: Page;
  private config: any;  // Loaded from config.json

  constructor(page: Page, config: any) {
    this.page = page;
    this.config = config;
  }

  async navigate() {
    await this.page.goto('/');
  }

  get betSlip(): Locator {
    return this.page.locator(this.config.selectors.betSlip);
  }

  get winLoseIndicator(): Locator {
    return this.page.locator(this.config.selectors.winLoseIndicator);
  }

  get historyTable(): Locator {
    return this.page.locator(this.config.selectors.historyTable);
  }

  async getDynamicUiElements(): Promise<string[]> {
    const elements: string[] = [];
    for (const selector of this.config.selectors.dynamicUiElements) {
      const texts = await this.page.locator(selector).allInnerTexts();
      elements.push(...texts);
    }
    return elements;
  }

  async placeBet(amount: number, event: string) {
    // Placeholder: Implement bet placement logic
    await this.page.fill('.bet-amount', amount.toString());
    await this.page.click(`.event[data-event="${event}"]`);
    await this.page.click('.place-bet');
  }

  async verifySettlement(expectedOutcome: 'win' | 'lose') {
    // Use API or UI verification
    const indicatorText = await this.winLoseIndicator.innerText();
    return indicatorText.includes(expectedOutcome);
  }

  async captureScreenshot(name: string) {
    await this.page.screenshot({ path: `e2e/visual-baselines/${name}.png` });
  }

  async startVideoRecord() {
    // Playwright auto-handles via config; custom if needed
  }
}