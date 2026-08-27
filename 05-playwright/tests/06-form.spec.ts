// Bài 06: Form — điền form, dropdown, checkbox
// Chạy: npm run bai06
// Test target: https://the-internet.herokuapp.com (trang web test nổi tiếng)

import { test, expect } from "@playwright/test";

test.describe("Bai06: Form", () => {
  // TODO 1: Truy cập https://the-internet.herokuapp.com/login
  // Điền username="tomsmith", password="SuperSecretPassword!"
  // Click nút "Login". Kiểm tra flash message có chứa "You logged into a secure area!"
  test("TODO1: đăng nhập form cơ bản", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/login");
    // TODO: fill username, fill password, click button Login
    // TODO: await expect(page.locator('#flash')).toContainText('You logged into')
    test.fail();
  });

  // TODO 2: Truy cập https://the-internet.herokuapp.com/checkboxes
  // Trang có 2 checkbox. Checkbox 1 chưa check, Checkbox 2 đã check.
  // Kiểm tra trạng thái ban đầu, rồi click để đảo ngược cả 2, kiểm tra lại.
  test("TODO2: checkbox tương tác", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/checkboxes");
    const checkboxes = page.locator('input[type="checkbox"]');
    // TODO: await expect(checkboxes.nth(0)).not.toBeChecked()  // checkbox 1 ban đầu unchecked
    // TODO: await expect(checkboxes.nth(1)).toBeChecked()       // checkbox 2 ban đầu checked
    // TODO: await checkboxes.nth(0).check()
    // TODO: await checkboxes.nth(1).uncheck()
    // TODO: kiểm tra trạng thái sau khi đổi
    test.fail();
  });

  // TODO 3: Truy cập https://the-internet.herokuapp.com/dropdown
  // Chọn option "Option 1" từ dropdown, kiểm tra giá trị đã chọn
  // (dùng selectOption({ label: 'Option 1' }) hoặc selectOption('1'))
  test("TODO3: dropdown selectOption", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/dropdown");
    // TODO: await page.locator('#dropdown').selectOption({ label: 'Option 1' })
    // TODO: await expect(page.locator('#dropdown')).toHaveValue('1')
    test.fail();
  });

  // TODO 4: Truy cập https://the-internet.herokuapp.com/key_presses
  // Nhấn phím "A" bằng page.keyboard.press('a'), kiểm tra text kết quả
  // chứa "A"
  test("TODO4: keyboard.press()", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/key_presses");
    await page.locator("body").click(); // focus trang
    // TODO: await page.keyboard.press('a')
    // TODO: await expect(page.locator('#result')).toContainText('A')
    test.fail();
  });
});
