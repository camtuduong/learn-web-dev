// Bài 07: Chụp màn hình (Screenshots)
// Chạy: npm run bai07

import { test, expect } from "@playwright/test";
import * as path from "path";
import * as fs from "fs";

const SCREENSHOTS_DIR = path.join(process.cwd(), "test-screenshots");

test.describe("Bai07: Chụp màn hình", () => {
  // TODO 1: Chụp screenshot toàn trang playwright.dev vào file 'playwright-home.png'
  // (dùng path.join(SCREENSHOTS_DIR, 'playwright-home.png'))
  // Sau đó kiểm tra file đó tồn tại bằng fs.existsSync()
  test("TODO1: chụp screenshot toàn trang", async ({ page }) => {
    await page.goto("https://playwright.dev");
    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
    const filePath = path.join(SCREENSHOTS_DIR, "playwright-home.png");
    // TODO: await page.screenshot({ path: filePath, fullPage: true })
    // TODO: expect(fs.existsSync(filePath)).toBe(true)
    test.fail();
  });

  // TODO 2: Chụp screenshot CHỈ phần tử header (locator('header'))
  // vào file 'playwright-header.png'. Kiểm tra file tồn tại.
  test("TODO2: chụp screenshot của 1 phần tử", async ({ page }) => {
    await page.goto("https://playwright.dev");
    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
    const filePath = path.join(SCREENSHOTS_DIR, "playwright-header.png");
    // TODO: await page.locator('header').screenshot({ path: filePath })
    // TODO: expect(fs.existsSync(filePath)).toBe(true)
    test.fail();
  });

  // TODO 3: Chụp screenshot và nhận trực tiếp Buffer (không save file)
  // Kiểm tra buffer.length > 0 (có dữ liệu)
  test("TODO3: chụp screenshot thành Buffer (không lưu file)", async ({
    page,
  }) => {
    await page.goto("https://example.com");
    // TODO: const buffer = await page.screenshot()
    // TODO: expect(buffer.length).toBeGreaterThan(0)
    test.fail();
  });

  // TODO 4: Sử dụng expect(page).toHaveScreenshot() để tạo/so sánh snapshot
  // (lần đầu chạy sẽ TẠO snapshot baseline, lần sau sẽ SO SÁNH)
  // Gọi với options: { maxDiffPixelRatio: 0.05 } để cho phép 5% sai khác
  test("TODO4: visual snapshot comparison", async ({ page }) => {
    await page.goto("https://example.com");
    // TODO: await expect(page).toHaveScreenshot('example-page.png', { maxDiffPixelRatio: 0.05 })
    test.fail();
  });
});
