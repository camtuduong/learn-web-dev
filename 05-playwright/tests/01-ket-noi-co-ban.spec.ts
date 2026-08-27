// ============================================================
// Bài 01: Kết nối cơ bản — cấu trúc test, goto, title, url
// ------------------------------------------------------------
// 📖 Khái niệm nền tảng:
//   - `test(name, async ({ page }) => {...})`: khai báo 1 test case
//   - `page`: đối tượng đại diện cho tab trình duyệt, được Playwright
//     tự tạo (sạch, không cookie) trước mỗi test
//   - `await page.goto(url)`: điều hướng đến URL
//   - `await page.title()`: trả về tiêu đề tab (thẻ <title>)
//   - `expect(actual).toXxx(expected)`: kiểm định
//
// Chạy: npm run bai01  |  Xem đáp án: npm run dapan01
// ============================================================

import { test, expect } from "@playwright/test";

// ---- Ví dụ đã viết sẵn — chạy được ngay ----
test("Ví dụ: playwright.dev tải được", async ({ page }) => {
  await page.goto("https://playwright.dev");
  // page.title() trả về nội dung thẻ <title>
  const tieuDe = await page.title();
  // expect(giaTri).toContain(chuoiConChua): kiểm tra chuỗi chứa chuỗi con
  expect(tieuDe).toContain("Playwright");
});

// ---- Bài tập (tìm TODO và sửa lại) ----

// TODO 1: Viết test kiểm tra trang https://playwright.dev có title
// chứa chữ "Playwright" (xem ví dụ bên trên)
test('Bai01 TODO1: playwright.dev có title chứa "Playwright"', async ({
  page,
}) => {
  // TODO: await page.goto(...)
  // TODO: const title = await page.title()
  // TODO: expect(title).toContain(...)
  test.fail(); // xoá dòng này sau khi làm xong
});

// TODO 2: Viết test truy cập https://example.com, kiểm tra URL hiện tại
// bằng page.url() — URL phải chứa "example.com"
test("Bai01 TODO2: example.com URL hợp lệ", async ({ page }) => {
  // TODO: goto + kiểm tra page.url().includes('example.com')
  test.fail();
});

// TODO 3: Viết test kiểm tra https://example.com có chứa heading "Example Domain"
// Gợi ý: page.locator('h1') hoặc page.getByRole('heading', { level: 1 })
//         rồi .textContent() để lấy text, expect(text).toContain(...)
test('Bai01 TODO3: example.com có heading "Example Domain"', async ({
  page,
}) => {
  // TODO
  test.fail();
});

// TODO 4: Dùng test.describe() để nhóm 2 test sau vào cùng một nhóm
// "Nhóm kiểm tra trang Playwright", mỗi test trong nhóm tự goto playwright.dev
// Test A: kiểm tra có thẻ <h1> visible
// Test B: kiểm tra URL bắt đầu bằng "https://"
test.describe("Bai01 TODO4: Nhóm kiểm tra trang Playwright", () => {
  // TODO: test.beforeEach + 2 test
  test("TODO: viết test A", async ({ page }) => {
    test.fail();
  });
  test("TODO: viết test B", async ({ page }) => {
    test.fail();
  });
});
