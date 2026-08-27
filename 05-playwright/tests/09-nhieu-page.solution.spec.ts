// ĐÁP ÁN — Bài 09: Nhiều trang/tab
import { test, expect } from "@playwright/test";

test.describe("Bai09: Nhiều trang/tab", () => {
  test("TODO1: mở tab mới với context.newPage()", async ({ context }) => {
    const page1 = await context.newPage();
    await page1.goto("https://playwright.dev");
    const page2 = await context.newPage();
    await page2.goto("https://example.com");
    await expect(page2).toHaveTitle(/Example/);
    await expect(page1).toHaveTitle(/Playwright/);
  });

  test("TODO2: xử lý popup/tab mới từ click link", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/windows");
    const [newPage] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByRole("link", { name: "Click Here" }).click(),
    ]);
    await newPage.waitForLoadState();
    await expect(newPage).toHaveTitle("New Window");
  });

  test("TODO3: 2 page điều hướng cùng lúc", async ({ context }) => {
    const [page1, page2] = await Promise.all([
      context.newPage(),
      context.newPage(),
    ]);
    await Promise.all([
      page1.goto("https://playwright.dev"),
      page2.goto("https://example.com"),
    ]);
    expect(await page1.title()).toContain("Playwright");
    expect(await page2.title()).toContain("Example");
  });
});
