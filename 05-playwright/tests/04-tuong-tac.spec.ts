// Bài 04: Tương tác (Actions) — click, fill, keyboard, hover
// Chạy: npm run bai04

import { test, expect } from "@playwright/test";

const TODO_URL = "https://demo.playwright.dev/todomvc";

test.describe("Bai04: Tương tác", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(TODO_URL);
  });

  // Hàm helper thêm todo (dùng lại trong nhiều test)
  async function themTodo(page: import("@playwright/test").Page, text: string) {
    await page.getByPlaceholder("What needs to be done?").fill(text);
    await page.keyboard.press("Enter");
  }

  // TODO 1: Thêm một todo "Học Playwright" và kiểm tra nó xuất hiện trong danh sách
  test("TODO1: fill + Enter tạo todo mới", async ({ page }) => {
    // TODO: fill input với "Học Playwright", nhấn Enter
    // TODO: kiểm tra page.locator('.todo-list li').count() === 1
    test.fail();
  });

  // TODO 2: Thêm "Buy milk", rồi click vào checkbox để đánh dấu là xong
  // (checkbox có class "toggle"). Kiểm tra todo-list item có class "completed"
  test("TODO2: click checkbox đánh dấu xong", async ({ page }) => {
    await themTodo(page, "Buy milk");
    // TODO: click checkbox: page.locator('.toggle')
    // TODO: await expect(page.locator('.todo-list li')).toHaveClass(/completed/)
    test.fail();
  });

  // TODO 3: Thêm "Todo cần xoá", rồi HOVER vào item đó để button delete xuất hiện,
  // sau đó click button delete (.destroy). Kiểm tra không còn todo nào.
  test("TODO3: hover + click xoá todo", async ({ page }) => {
    await themTodo(page, "Todo cần xoá");
    const item = page.locator(".todo-list li").first();
    // TODO: await item.hover()
    // TODO: await item.locator('.destroy').click()
    // TODO: await expect(page.locator('.todo-list li')).toHaveCount(0)
    test.fail();
  });

  // TODO 4: Double-click vào todo text để chỉnh sửa (edit mode),
  // xoá text cũ, nhập text mới "Đã sửa", nhấn Enter, kiểm tra text mới
  test("TODO4: double-click để chỉnh sửa todo", async ({ page }) => {
    await themTodo(page, "Text cũ");
    const label = page.locator(".todo-list li label").first();
    // TODO: await label.dblclick()
    // TODO: const editInput = page.locator('.todo-list li .edit')
    // TODO: await editInput.clear()
    // TODO: await editInput.fill('Đã sửa')
    // TODO: await editInput.press('Enter')
    // TODO: await expect(label).toHaveText('Đã sửa')
    test.fail();
  });
});
