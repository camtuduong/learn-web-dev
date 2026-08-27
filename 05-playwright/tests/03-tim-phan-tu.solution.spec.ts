// ĐÁP ÁN — Bài 03: Locators
import { test, expect } from "@playwright/test";

const TODO_URL = "https://demo.playwright.dev/todomvc";

test.describe("Bai03: Locators", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(TODO_URL);
  });

  test("TODO1: tìm input bằng getByPlaceholder", async ({ page }) => {
    const input = page.getByPlaceholder("What needs to be done?");
    await expect(input).toBeVisible();
  });

  test("TODO2: tìm todo item bằng getByText", async ({ page }) => {
    await page.getByPlaceholder("What needs to be done?").fill("Hello World");
    await page.keyboard.press("Enter");
    await expect(page.getByText("Hello World")).toBeVisible();
  });

  test("TODO3: tìm heading bằng getByRole", async ({ page }) => {
    const h1 = page.getByRole("heading", { name: "todos" });
    await expect(h1).toHaveText("todos");
  });

  test("TODO4: tìm phần tử theo vị trí với .nth()", async ({ page }) => {
    const input = page.getByPlaceholder("What needs to be done?");
    for (const todo of ["A", "B", "C"]) {
      await input.fill(todo);
      await page.keyboard.press("Enter");
    }
    const secondItem = page.locator(".todo-list li").nth(1).locator("label");
    await expect(secondItem).toHaveText("B");
  });
});
