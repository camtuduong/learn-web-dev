// ĐÁP ÁN — Bài 06: Form
import { test, expect } from "@playwright/test";

test.describe("Bai06: Form", () => {
  test("TODO1: đăng nhập form cơ bản", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/login");
    await page.locator("#username").fill("tomsmith");
    await page.locator("#password").fill("SuperSecretPassword!");
    await page.getByRole("button", { name: /Login/ }).click();
    await expect(page.locator("#flash")).toContainText("You logged into");
  });

  test("TODO2: checkbox tương tác", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/checkboxes");
    const checkboxes = page.locator('input[type="checkbox"]');
    await expect(checkboxes.nth(0)).not.toBeChecked();
    await expect(checkboxes.nth(1)).toBeChecked();
    await checkboxes.nth(0).check();
    await checkboxes.nth(1).uncheck();
    await expect(checkboxes.nth(0)).toBeChecked();
    await expect(checkboxes.nth(1)).not.toBeChecked();
  });

  test("TODO3: dropdown selectOption", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/dropdown");
    await page.locator("#dropdown").selectOption({ label: "Option 1" });
    await expect(page.locator("#dropdown")).toHaveValue("1");
  });

  test("TODO4: keyboard.press()", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/key_presses");
    await page.locator("body").click();
    await page.keyboard.press("a");
    await expect(page.locator("#result")).toContainText("A");
  });
});
