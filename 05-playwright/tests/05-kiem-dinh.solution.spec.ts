// ĐÁP ÁN — Bài 05: Kiểm định (Assertions)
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

  test("TODO1: toHaveTitle", async ({ page }) => {
    await expect(page).toHaveTitle("React • TodoMVC");
  });

  test("TODO2: toHaveCount", async ({ page }) => {
    for (const t of ["A", "B", "C"]) await themTodo(page, t);
    await expect(page.locator(".todo-list li")).toHaveCount(3);
  });

  test("TODO3: toHaveClass", async ({ page }) => {
    await themTodo(page, "Test class");
    await page.locator(".toggle").click();
    await expect(page.locator(".todo-list li")).toHaveClass(/completed/);
  });

  test("TODO4: toHaveValue", async ({ page }) => {
    const input = page.getByPlaceholder("What needs to be done?");
    await input.fill("Chưa nhấn Enter");
    await expect(input).toHaveValue("Chưa nhấn Enter");
  });

  test("TODO5: toContainText trong footer", async ({ page }) => {
    await themTodo(page, "Single todo");
    await page.locator(".toggle").click();
    await expect(page.locator(".todo-count")).toContainText("0 items left");
  });
});
