// ĐÁP ÁN — Bài 08: Network Mocking
import { test, expect } from "@playwright/test";

test.describe("Bai08: Network Mocking", () => {
  test("TODO1: block request ảnh", async ({ page }) => {
    await page.route(/\.(png|jpg|gif)$/, (route) => route.abort());
    await page.goto("https://playwright.dev");
    await expect(page.locator("h1").first()).toBeVisible();
  });

  test("TODO2: mock API response trả về JSON giả", async ({ page }) => {
    await page.route("**/posts**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([{ id: 99, title: "Bài test giả" }]),
      });
    });
    await page.goto("https://jsonplaceholder.typicode.com/posts");
    await expect(page.locator("body")).toContainText("Bài test giả");
  });

  test("TODO3: mock API trả về lỗi 503", async ({ page }) => {
    let responseStatus = 0;
    await page.route("**/users**", (route) =>
      route.fulfill({ status: 503, body: "Service Unavailable" }),
    );
    page.on("response", (res) => {
      if (res.url().includes("users")) responseStatus = res.status();
    });
    await page.goto("https://jsonplaceholder.typicode.com/users");
    expect(responseStatus).toBe(503);
  });

  test("TODO4: spy on network request", async ({ page }) => {
    const urls: string[] = [];
    page.on("request", (req) => urls.push(req.url()));
    await page.goto("https://playwright.dev");
    expect(urls.some((url) => url.includes("playwright.dev"))).toBe(true);
  });
});
