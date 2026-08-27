// ĐÁP ÁN — Bài 07: Chụp màn hình
import { test, expect } from "@playwright/test";
import * as path from "path";
import * as fs from "fs";

const SCREENSHOTS_DIR = path.join(process.cwd(), "test-screenshots");

test.describe("Bai07: Chụp màn hình", () => {
  test("TODO1: chụp screenshot toàn trang", async ({ page }) => {
    await page.goto("https://playwright.dev");
    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
    const filePath = path.join(SCREENSHOTS_DIR, "playwright-home.png");
    await page.screenshot({ path: filePath, fullPage: true });
    expect(fs.existsSync(filePath)).toBe(true);
  });

  test("TODO2: chụp screenshot của 1 phần tử", async ({ page }) => {
    await page.goto("https://playwright.dev");
    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
    const filePath = path.join(SCREENSHOTS_DIR, "playwright-header.png");
    await page.locator("header").screenshot({ path: filePath });
    expect(fs.existsSync(filePath)).toBe(true);
  });

  test("TODO3: chụp screenshot thành Buffer", async ({ page }) => {
    await page.goto("https://example.com");
    const buffer = await page.screenshot();
    expect(buffer.length).toBeGreaterThan(0);
  });

  test("TODO4: visual snapshot comparison", async ({ page }) => {
    await page.goto("https://example.com");
    await expect(page).toHaveScreenshot("example-page.png", {
      maxDiffPixelRatio: 0.05,
    });
  });
});
