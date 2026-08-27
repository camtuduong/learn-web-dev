// ============================================================
// Bài 10: Dự án — Test E2E TodoMVC App từ A đến Z
// ------------------------------------------------------------
// 📖 Đây là bài tổng hợp cuối khoá. Bạn sẽ viết bộ test E2E đầy
//    đủ cho TodoMVC app tại demo.playwright.dev/todomvc — bao gồm:
//    - Thêm todo
//    - Đánh dấu xong
//    - Xoá todo
//    - Lọc theo trạng thái (All/Active/Completed)
//    - Clear completed
//    - Edit todo (double-click)
//    Đây là kiểu test bạn sẽ viết trong dự án thực tế.
//
// Chạy: npm run bai10  |  Xem đáp án: npm run dapan10
// ============================================================

import { test, expect } from "@playwright/test";

const TODO_URL = "https://demo.playwright.dev/todomvc";

// ---- Helper dùng chung ----
async function themTodo(page: import("@playwright/test").Page, text: string) {
  await page.getByPlaceholder("What needs to be done?").fill(text);
  await page.keyboard.press("Enter");
}

// ---- Bài tập ----

test.describe("Bai10: TodoMVC — Bộ test đầy đủ", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(TODO_URL);
  });

  // TODO 1: Trang ban đầu rỗng — kiểm tra không có todo nào, footer không hiển thị
  test("TODO1: trang ban đầu rỗng", async ({ page }) => {
    // TODO: await expect(page.locator('.todo-list li')).toHaveCount(0)
    // TODO: await expect(page.locator('.footer')).not.toBeVisible()
    test.fail();
  });

  // TODO 2: Thêm 1 todo → kiểm tra xuất hiện trong danh sách
  test("TODO2: thêm 1 todo mới", async ({ page }) => {
    // TODO: await themTodo(page, 'Học Playwright')
    // TODO: await expect(page.locator('.todo-list li')).toHaveCount(1)
    // TODO: await expect(page.locator('.todo-list li label')).toHaveText('Học Playwright')
    test.fail();
  });

  // TODO 3: Thêm 3 todos → kiểm tra footer hiển thị "3 items left"
  test("TODO3: footer hiển thị số items left", async ({ page }) => {
    // TODO: thêm 3 todos khác nhau
    // TODO: await expect(page.locator('.todo-count')).toContainText('3 items left')
    test.fail();
  });

  // TODO 4: Đánh dấu 1 todo là xong → kiểm tra có class "completed"
  //         và footer hiển thị "2 items left" (khi có 3 todos)
  test("TODO4: đánh dấu todo là xong", async ({ page }) => {
    // TODO: thêm 3 todos
    // TODO: click checkbox của todo đầu tiên
    // TODO: expect li có class "completed"
    // TODO: expect footer nói "2 items left"
    test.fail();
  });

  // TODO 5: Lọc "Active" — chỉ hiện todos chưa xong
  test("TODO5: lọc Active", async ({ page }) => {
    for (const t of ["A", "B", "C"]) await themTodo(page, t);
    await page.locator(".toggle").first().click(); // đánh dấu A là xong
    // TODO: click filter "Active"
    // TODO: await expect(page.locator('.todo-list li')).toHaveCount(2)
    test.fail();
  });

  // TODO 6: Lọc "Completed" — chỉ hiện todos đã xong
  test("TODO6: lọc Completed", async ({ page }) => {
    for (const t of ["X", "Y"]) await themTodo(page, t);
    await page.locator(".toggle").first().click(); // đánh dấu X là xong
    // TODO: click filter "Completed"
    // TODO: await expect(page.locator('.todo-list li')).toHaveCount(1)
    // TODO: await expect(page.locator('.todo-list li label')).toHaveText('X')
    test.fail();
  });

  // TODO 7: Clear completed — xoá tất cả todos đã xong
  test("TODO7: clear completed", async ({ page }) => {
    for (const t of ["P", "Q", "R"]) await themTodo(page, t);
    await page.locator(".toggle").nth(0).click(); // P xong
    await page.locator(".toggle").nth(1).click(); // Q xong
    // TODO: click "Clear completed" button
    // TODO: await expect(page.locator('.todo-list li')).toHaveCount(1) // chỉ còn R
    test.fail();
  });

  // TODO 8: Xoá 1 todo bằng button destroy (hover rồi click)
  test("TODO8: xoá todo", async ({ page }) => {
    await themTodo(page, "Xoá tôi");
    const item = page.locator(".todo-list li").first();
    // TODO: await item.hover()
    // TODO: await item.locator('.destroy').click()
    // TODO: await expect(page.locator('.todo-list li')).toHaveCount(0)
    test.fail();
  });

  // TODO 9: Edit todo — double-click để chỉnh sửa, nhấn Enter để lưu
  test("TODO9: chỉnh sửa todo", async ({ page }) => {
    await themTodo(page, "Cũ");
    // TODO: double-click label, clear, fill 'Mới', press Enter
    // TODO: await expect(page.locator('.todo-list li label')).toHaveText('Mới')
    test.fail();
  });

  // TODO 10: Toggle All — đánh dấu TẤT CẢ todos là xong bằng checkbox "#toggle-all"
  test("TODO10: toggle-all đánh dấu tất cả", async ({ page }) => {
    for (const t of ["1", "2", "3"]) await themTodo(page, t);
    // TODO: await page.locator('#toggle-all').click()
    // TODO: await expect(page.locator('.todo-list li.completed')).toHaveCount(3)
    test.fail();
  });
});
