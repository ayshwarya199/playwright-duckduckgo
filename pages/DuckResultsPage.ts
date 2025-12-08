import { Page } from "@playwright/test";

export class DuckResultsPage {
  readonly page: Page;
  readonly firstResult = "a.result__a"; // DuckDuckGo first link

  constructor(page: Page) {
    this.page = page;
  }

  async clickFirstResult() {
    await this.page.waitForSelector(this.firstResult);
    await this.page.click(this.firstResult);
  }
}
