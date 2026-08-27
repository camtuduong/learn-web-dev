// Bài 09: Nhiều trang và tab (Multi-page / Popup)
// Chạy: npm run bai09

import { test, expect } from "@playwright/test";

test.describe("Bai09: Nhiều trang/tab", () => {
  // TODO 1: Mở tab mới cùng browser context, điều hướng đến playwright.dev
  // Kiểm tra tab mới có title chứa "Playwright"
  test("TODO1: mở tab mới với context.newPage()", async ({ context }) => {
    const page1 = await context.newPage();
    await page1.goto("https://playwright.dev");
    // TODO: const page2 = await context.newPage()
    // TODO: await page2.goto('https://example.com')
    // TODO: await expect(page2).toHaveTitle(/Example/)
    // TODO: kiểm tra page1 (playwright.dev) vẫn ok:
    // TODO: await expect(page1).toHaveTitle(/Playwright/)
    test.fail();
  });

  // TODO 2: Xử lý popup — truy cập https://the-internet.herokuapp.com/windows
  // Click "Click Here" — nó mở tab mới. Dùng page.waitForEvent('popup') để lấy tab mới.
  // Kiểm tra tab mới có title "New Window"
  test("TODO2: xử lý popup/tab mới từ click link", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/windows");
    // TODO: const [newPage] = await Promise.all([
    //         page.waitForEvent('popup'),
    //         page.getByRole('link', { name: 'Click Here' }).click()
    //       ])
    // TODO: await newPage.waitForLoadState()
    // TODO: await expect(newPage).toHaveTitle('New Window')
    test.fail();
  });

  // TODO 3: Điều hướng 2 page đồng thời, kiểm tra cả 2 tải thành công
  test("TODO3: 2 page điều hướng cùng lúc (Promise.all)", async ({
    context,
  }) => {
    const [page1, page2] = await Promise.all([
      context.newPage(),
      context.newPage(),
    ]);
    // TODO: await Promise.all([
    //         page1.goto('https://playwright.dev'),
    //         page2.goto('https://example.com'),
    //       ])
    // TODO: expect(await page1.title()).toContain('Playwright')
    // TODO: expect(await page2.title()).toContain('Example')
    test.fail();
  });
});
