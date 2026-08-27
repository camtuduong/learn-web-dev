// ĐÁP ÁN — Bài 01: Kết nối cơ bản
import { test, expect } from "@playwright/test";

test("Ví dụ: playwright.dev tải được", async ({ page }) => {
  await page.goto("https://playwright.dev");
  expect(await page.title()).toContain("Playwright");
});

test('Bai01 TODO1: playwright.dev có title chứa "Playwright"', async ({
  page,
}) => {
  await page.goto("https://playwright.dev");
  const title = await page.title();
  expect(title).toContain("Playwright");
});

test("Bai01 TODO2: example.com URL hợp lệ", async ({ page }) => {
  await page.goto("https://example.com");
  expect(page.url()).toContain("example.com");
});

test('Bai01 TODO3: example.com có heading "Example Domain"', async ({
  page,
}) => {
  await page.goto("https://example.com");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toBeVisible();
  expect(await h1.textContent()).toContain("Example Domain");
});

test.describe("Bai01 TODO4: Nhóm kiểm tra trang Playwright", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://playwright.dev");
  });

  test("Test A: có thẻ h1 visible", async ({ page }) => {
    await expect(page.locator("h1").first()).toBeVisible();
  });

  test("Test B: URL bắt đầu bằng https://", async ({ page }) => {
    expect(page.url()).toMatch(/^https:\/\//);
  });
});
