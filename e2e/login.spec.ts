import { test, expect } from "@playwright/test";

test.describe("Login Page", () => {
  test("login successfully", async ({ page }) => {
    await page.goto("/login");

    await page.getByTestId("email-input").fill("admin@gmail.com");
    await page.getByTestId("password-input").fill("password123");

    await page.getByTestId("login-button").click();

    await expect(page.getByText(/login success/i)).toBeVisible();
  });

  test("shows validation error when fields empty", async ({ page }) => {
    await page.goto("/login");

    await page.getByTestId("login-button").click();

    await expect(page.getByText("Please input your email!")).toBeVisible();

    await expect(page.getByText("Please input your password!")).toBeVisible();
  });
});
