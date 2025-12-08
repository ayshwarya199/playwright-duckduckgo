import { test, expect } from "@playwright/test";
import { DuckHomePage } from "../pages/DuckHomePage";
import { DuckResultsPage } from "../pages/DuckResultsPage";

test("DuckDuckGo search and click first result", async ({ page }) => {
  const home = new DuckHomePage(page);
  const results = new DuckResultsPage(page);

  await home.goto();
  await home.searchFor("Playwright automation");

  await results.clickFirstResult();

  // basic validation
  await expect(page).toHaveURL(/http/);
  console.log('Test finished — browser will stay open for 30s');
  await page.waitForTimeout(30000);  // 30 seconds
});
