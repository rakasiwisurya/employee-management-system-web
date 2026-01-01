import { test, expect } from "@playwright/test";
import path from "path";

test.describe("Import CSV", () => {
  test("upload CSV file", async ({ page }) => {
    await page.goto("/login");

    await page.getByTestId("email-input").fill("admin@gmail.com");
    await page.getByTestId("password-input").fill("password123");
    await page.getByTestId("login-button").click();
    await page.waitForURL("/");

    const uploadInput = page.locator('input[type="file"]');

    const filePath = path.resolve(__dirname, "../public/csv/employees10.csv");

    await uploadInput.setInputFiles(filePath);

    await expect(page.locator(".ant-progress")).toBeVisible({ timeout: 60000 });
    await expect(page.locator("text=CSV Import Finished")).toBeVisible({
      timeout: 60000,
    });
  });
});
