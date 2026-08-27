// Bài 05: Kiểm định (Assertions) — expect()
// ------------------------------------------------------------
// 📖 Playwright có 2 loại assertion:
//    1. "Web-first assertion": expect(locator).toXxx() — tự động RETRY
//       cho đến khi pass hoặc hết timeout. Đây là cách đúng nhất.
//    2. "Non-web assertion": expect(value).toXxx() — không retry,
//       dùng cho giá trị đã có sẵn (như string, number).
//
//    Assertion quan trọng nhất cần nhớ:
//    expect(locator).toBeVisible()    — phần tử có hiển thị không
//    expect(locator).toHaveText(str)  — text chính xác (hoặc regex)
//    expect(locator).toHaveValue(str) — value của input
//    expect(locator).toHaveCount(n)   — số lượng locator tìm được
//    expect(locator).toBeChecked()    — checkbox đã check chưa
//    expect(page).toHaveURL(pattern)  — URL của page (string/regex)
//    expect(page).toHaveTitle(str)    — title của page
//
// Chạy: npm run bai05

import { test, expect } from "@playwright/test";

const TODO_URL = "https://demo.playwright.dev/todomvc";

test.describe("Bai05: Assertions", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(TODO_URL);
  });

  async function themTodo(page: import("@playwright/test").Page, text: string) {
    await page.getByPlaceholder("What needs to be done?").fill(text);
    await page.keyboard.press("Enter");
  }

  // TODO 1: Kiểm tra trang có đúng title "React • TodoMVC"
  test("TODO1: toHaveTitle", async ({ page }) => {
    // TODO: await expect(page).toHaveTitle('React • TodoMVC')
    test.fail();
  });

  // TODO 2: Thêm 3 todos, kiểm tra tổng số li trong .todo-list là 3
  test("TODO2: toHaveCount", async ({ page }) => {
    for (const t of ["A", "B", "C"]) await themTodo(page, t);
    // TODO: await expect(page.locator('.todo-list li')).toHaveCount(3)
    test.fail();
  });

  // TODO 3: Thêm todo, đánh dấu xong, kiểm tra phần tử có class "completed"
  test("TODO3: toHaveClass", async ({ page }) => {
    await themTodo(page, "Test class");
    await page.locator(".toggle").click();
    // TODO: await expect(page.locator('.todo-list li')).toHaveClass(/completed/)
    test.fail();
  });

  // TODO 4: Kiểm tra giá trị của input (sau khi fill chưa Enter, value vẫn còn)
  test("TODO4: toHaveValue", async ({ page }) => {
    const input = page.getByPlaceholder("What needs to be done?");
    await input.fill("Chưa nhấn Enter");
    // TODO: await expect(input).toHaveValue('Chưa nhấn Enter')
    test.fail();
  });

  // TODO 5: Thêm todo, đánh dấu xong, kiểm tra footer hiển thị "0 items left"
  test("TODO5: toContainText trong footer", async ({ page }) => {
    await themTodo(page, "Single todo");
    await page.locator(".toggle").click();
    // TODO: await expect(page.locator('.todo-count')).toContainText('0 items left')
    test.fail();
  });
});
