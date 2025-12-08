import { Page } from "@playwright/test";

export class DuckHomePage {
  readonly page: Page;
  readonly searchBox = 'input[name="q"]';

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto("https://duckduckgo.com/");
  }

  async searchFor(query: string) {
    await this.page.fill(this.searchBox, query);
    await this.page.keyboard.press("Enter");
  }
}
