// ĐÁP ÁN — Bài 10: Test E2E TodoMVC đầy đủ
import { test, expect } from "@playwright/test";

const TODO_URL = "https://demo.playwright.dev/todomvc";

async function themTodo(page: import("@playwright/test").Page, text: string) {
  await page.getByPlaceholder("What needs to be done?").fill(text);
  await page.keyboard.press("Enter");
}

test.describe("Bai10: TodoMVC — Bộ test đầy đủ", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(TODO_URL);
  });

  test("TODO1: trang ban đầu rỗng", async ({ page }) => {
    await expect(page.locator(".todo-list li")).toHaveCount(0);
    await expect(page.locator(".footer")).not.toBeVisible();
  });

  test("TODO2: thêm 1 todo mới", async ({ page }) => {
    await themTodo(page, "Học Playwright");
    await expect(page.locator(".todo-list li")).toHaveCount(1);
    await expect(page.locator(".todo-list li label")).toHaveText(
      "Học Playwright",
    );
  });

  test("TODO3: footer hiển thị số items left", async ({ page }) => {
    for (const t of ["A", "B", "C"]) await themTodo(page, t);
    await expect(page.locator(".todo-count")).toContainText("3 items left");
  });

  test("TODO4: đánh dấu todo là xong", async ({ page }) => {
    for (const t of ["A", "B", "C"]) await themTodo(page, t);
    await page.locator(".toggle").first().click();
    await expect(page.locator(".todo-list li").first()).toHaveClass(
      /completed/,
    );
    await expect(page.locator(".todo-count")).toContainText("2 items left");
  });

  test("TODO5: lọc Active", async ({ page }) => {
    for (const t of ["A", "B", "C"]) await themTodo(page, t);
    await page.locator(".toggle").first().click();
    await page.getByRole("link", { name: "Active" }).click();
    await expect(page.locator(".todo-list li")).toHaveCount(2);
  });

  test("TODO6: lọc Completed", async ({ page }) => {
    for (const t of ["X", "Y"]) await themTodo(page, t);
    await page.locator(".toggle").first().click();
    await page.getByRole("link", { name: "Completed" }).click();
    await expect(page.locator(".todo-list li")).toHaveCount(1);
    await expect(page.locator(".todo-list li label")).toHaveText("X");
  });

  test("TODO7: clear completed", async ({ page }) => {
    for (const t of ["P", "Q", "R"]) await themTodo(page, t);
    await page.locator(".toggle").nth(0).click();
    await page.locator(".toggle").nth(1).click();
    await page.getByRole("button", { name: "Clear completed" }).click();
    await expect(page.locator(".todo-list li")).toHaveCount(1);
  });

  test("TODO8: xoá todo", async ({ page }) => {
    await themTodo(page, "Xoá tôi");
    const item = page.locator(".todo-list li").first();
    await item.hover();
    await item.locator(".destroy").click();
    await expect(page.locator(".todo-list li")).toHaveCount(0);
  });

  test("TODO9: chỉnh sửa todo", async ({ page }) => {
    await themTodo(page, "Cũ");
    const label = page.locator(".todo-list li label").first();
    await label.dblclick();
    const editInput = page.locator(".todo-list li .edit");
    await editInput.clear();
    await editInput.fill("Mới");
    await editInput.press("Enter");
    await expect(label).toHaveText("Mới");
  });

  test("TODO10: toggle-all đánh dấu tất cả", async ({ page }) => {
    for (const t of ["1", "2", "3"]) await themTodo(page, t);
    await page.locator("#toggle-all").click();
    await expect(page.locator(".todo-list li.completed")).toHaveCount(3);
  });
});
