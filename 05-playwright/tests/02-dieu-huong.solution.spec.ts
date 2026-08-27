// ĐÁP ÁN — Bài 02: Điều hướng
import { test, expect } from "@playwright/test";

test.describe("Bai02: Điều hướng", () => {
  test("TODO1: click vào link Docs", async ({ page }) => {
    await page.goto("https://playwright.dev");
    await page.getByRole("link", { name: "Docs" }).first().click();
    await expect(page).toHaveURL(/\/docs\//);
  });

  test("TODO2: goBack() quay lại trang trước", async ({ page }) => {
    await page.goto("https://playwright.dev");
    await page.goto("https://playwright.dev/docs/intro");
    await page.goBack();
    expect(page.url()).not.toContain("/docs/");
  });

  test("TODO3: reload() trang vẫn load được", async ({ page }) => {
    await page.goto("https://playwright.dev");
    const titleBefore = await page.title();
    await page.reload();
    expect(await page.title()).toBe(titleBefore);
  });

  test("TODO4: waitForURL sau khi redirect", async ({ page }) => {
    await page.goto("http://example.com");
    await page.waitForURL("**/example.com**");
    expect(page.url()).toContain("example.com");
  });
});
