// Bài 03: Tìm phần tử — Locator API
// ------------------------------------------------------------
// 📖 Playwright khuyến nghị dùng "Locator" thay vì querySelector/XPath.
//    Locators ưu tiên theo semantic HTML (role, label, text) để test bền vững
//    hơn — không bị vỡ khi developer đổi CSS class.
//
//    Ưu tiên dùng theo thứ tự:
//    1. getByRole    — tìm theo ARIA role: button, link, heading, textbox...
//    2. getByText    — tìm theo nội dung text hiển thị
//    3. getByLabel   — tìm input được liên kết với <label>
//    4. getByPlaceholder — tìm input theo placeholder
//    5. CSS selector — page.locator('css > selector')
//    6. XPath        — page.locator('//xpath/...')  [cuối cùng]
//
// Chạy: npm run bai03

import { test, expect } from "@playwright/test";

const TODO_URL = "https://demo.playwright.dev/todomvc";

test.describe("Bai03: Locators", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(TODO_URL);
  });

  // TODO 1: Tìm ô input chính bằng getByPlaceholder("What needs to be done?")
  // và kiểm tra nó visible
  test("TODO1: tìm input bằng getByPlaceholder", async ({ page }) => {
    // TODO: const input = page.getByPlaceholder('What needs to be done?')
    // TODO: await expect(input).toBeVisible()
    test.fail();
  });

  // TODO 2: Gõ "Hello World" vào input rồi tìm todo item vừa tạo bằng
  // getByText("Hello World") và kiểm tra nó visible
  // (nhớ Enter sau khi fill để tạo todo)
  test("TODO2: tìm todo item bằng getByText", async ({ page }) => {
    await page.getByPlaceholder("What needs to be done?").fill("Hello World");
    await page.keyboard.press("Enter");
    // TODO: const item = page.getByText('Hello World')
    // TODO: await expect(item).toBeVisible()
    test.fail();
  });

  // TODO 3: Tìm header "todos" bằng getByRole('heading')
  // kiểm tra text của nó là "todos"
  test("TODO3: tìm heading bằng getByRole", async ({ page }) => {
    // TODO: const h1 = page.getByRole('heading', { name: 'todos' })
    // TODO: await expect(h1).toHaveText('todos')
    test.fail();
  });

  // TODO 4: Dùng locator(':nth-child(2)') hoặc .nth(1) để tìm todo item thứ 2
  // khi có 3 todos ["A", "B", "C"]. Kiểm tra text của item thứ 2 là "B"
  test("TODO4: tìm phần tử theo vị trí với .nth()", async ({ page }) => {
    const input = page.getByPlaceholder("What needs to be done?");
    for (const todo of ["A", "B", "C"]) {
      await input.fill(todo);
      await page.keyboard.press("Enter");
    }
    // TODO: const secondItem = page.getByTestId('todo-title').nth(1)  hoặc
    //       page.locator('.todo-list li').nth(1).locator('label')
    // TODO: await expect(secondItem).toHaveText('B')
    test.fail();
  });
});
