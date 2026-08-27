// Bài 02: Điều hướng (Navigation)
// Chạy: npm run bai02

import { test, expect } from "@playwright/test";

test.describe("Bai02: Điều hướng", () => {
  // TODO 1: Truy cập playwright.dev, click link "Docs" ở nav, kiểm tra URL
  // mới chứa "/docs/" (dùng page.getByRole('link', { name: 'Docs' }).click())
  test("TODO1: click vào link Docs", async ({ page }) => {
    await page.goto("https://playwright.dev");
    // TODO: tìm và click link Docs
    // TODO: await expect(page).toHaveURL(/\/docs\//)
    test.fail();
  });

  // TODO 2: Điều hướng tới playwright.dev/docs, rồi goBack(), kiểm tra quay lại trang gốc
  test("TODO2: goBack() quay lại trang trước", async ({ page }) => {
    await page.goto("https://playwright.dev");
    await page.goto("https://playwright.dev/docs/intro");
    // TODO: await page.goBack()
    // TODO: expect(page.url()).not.toContain('/docs/')
    test.fail();
  });

  // TODO 3: Reload trang và kiểm tra title vẫn như cũ
  test("TODO3: reload() trang vẫn load được", async ({ page }) => {
    await page.goto("https://playwright.dev");
    const titleBefore = await page.title();
    // TODO: await page.reload()
    // TODO: expect(await page.title()).toBe(titleBefore)
    test.fail();
  });

  // TODO 4: Dùng page.waitForURL() — truy cập example.com và đợi URL thay đổi
  // (trong trường hợp này http:// redirect sang https://)
  test("TODO4: waitForURL sau khi redirect", async ({ page }) => {
    await page.goto("http://example.com");
    // TODO: await page.waitForURL('**/example.com**')
    // TODO: expect(page.url()).toContain('example.com')
    test.fail();
  });
});
