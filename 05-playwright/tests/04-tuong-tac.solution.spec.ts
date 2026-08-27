// ĐÁP ÁN — Bài 04: Tương tác
import { test, expect } from "@playwright/test";

const TODO_URL = "https://demo.playwright.dev/todomvc";

test.describe("Bai04: Tương tác", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(TODO_URL);
  });

  async function themTodo(page: import("@playwright/test").Page, text: string) {
    await page.getByPlaceholder("What needs to be done?").fill(text);
    await page.keyboard.press("Enter");
  }

  test("TODO1: fill + Enter tạo todo mới", async ({ page }) => {
    await themTodo(page, "Học Playwright");
    await expect(page.locator(".todo-list li")).toHaveCount(1);
  });

  test("TODO2: click checkbox đánh dấu xong", async ({ page }) => {
    await themTodo(page, "Buy milk");
    await page.locator(".toggle").click();
    await expect(page.locator(".todo-list li")).toHaveClass(/completed/);
  });

  test("TODO3: hover + click xoá todo", async ({ page }) => {
    await themTodo(page, "Todo cần xoá");
    const item = page.locator(".todo-list li").first();
    await item.hover();
    await item.locator(".destroy").click();
    await expect(page.locator(".todo-list li")).toHaveCount(0);
  });

  test("TODO4: double-click để chỉnh sửa todo", async ({ page }) => {
    await themTodo(page, "Text cũ");
    const label = page.locator(".todo-list li label").first();
    await label.dblclick();
    const editInput = page.locator(".todo-list li .edit");
    await editInput.clear();
    await editInput.fill("Đã sửa");
    await editInput.press("Enter");
    await expect(label).toHaveText("Đã sửa");
  });
});
