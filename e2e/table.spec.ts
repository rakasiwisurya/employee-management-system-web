import { test, expect } from "@playwright/test";

test.describe("Dashboard Table", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");

    await page.getByTestId("email-input").fill("admin@gmail.com");
    await page.getByTestId("password-input").fill("password123");

    await page.getByTestId("login-button").click();

    await page.waitForURL("/");
  });

  test("search functionality", async ({ page }) => {
    const searchInput = page.getByTestId("search-input").locator("input");
    await searchInput.fill("Rudi");
    await searchInput.press("Enter");

    const row = page.locator("table tbody tr td").first();
    await expect(row).toContainText("Rudi");
  });

  test("pagination next/prev buttons", async ({ page }) => {
    const nextBtn = page.getByTestId("next-table-button");
    const prevBtn = page.getByTestId("prev-table-button");
    const pageNumber = page.getByTestId("page-number");

    await expect(pageNumber).toContainText("Page 1");

    await nextBtn.click();
    await expect(pageNumber).toContainText("Page 2");

    await prevBtn.click();
    await expect(pageNumber).toContainText("Page 1");
  });

  test("sorting by column", async ({ page }) => {
    const nameHeader = page.getByTestId("name-column-table");

    // Ascending
    await nameHeader.click();

    // Get all visible names in the table
    const visibleRows = page.locator("table tbody tr");
    const nameCellsAsc = await visibleRows
      .locator("td")
      .nth(0)
      .allTextContents();

    // Make a sorted copy and compare
    const sortedAsc = [...nameCellsAsc].sort((a, b) => a.localeCompare(b));
    expect(nameCellsAsc).toEqual(sortedAsc);

    // Descending
    await nameHeader.click();

    const nameCellsDesc = await visibleRows
      .locator("td")
      .nth(0)
      .allTextContents();
    const sortedDesc = [...nameCellsDesc].sort((a, b) => b.localeCompare(a));
    expect(nameCellsDesc).toEqual(sortedDesc);
  });
});
