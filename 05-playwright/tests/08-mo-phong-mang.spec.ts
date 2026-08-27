// Bài 08: Mô phỏng mạng (Network Mocking / Route Interception)
// ------------------------------------------------------------
// 📖 `page.route(pattern, handler)` cho phép chặn và điều chỉnh
//    bất kỳ request HTTP nào trình duyệt gửi đi. Rất hữu ích để:
//    - Mock API response (trả về dữ liệu giả, không cần server thật)
//    - Test xử lý lỗi (giả lập API trả về 500)
//    - Tăng tốc test bằng cách block resource không cần (images, analytics)
//
// Chạy: npm run bai08

import { test, expect } from "@playwright/test";

test.describe("Bai08: Network Mocking", () => {
  // TODO 1: Dùng page.route() để block tất cả request ảnh (*.png, *.jpg, *.gif)
  // khi tải playwright.dev. Kiểm tra trang vẫn tải thành công (có heading visible)
  // Gợi ý: page.route(/\.(png|jpg|gif)$/, route => route.abort())
  test("TODO1: block request ảnh", async ({ page }) => {
    // TODO: page.route để abort các request ảnh
    await page.goto("https://playwright.dev");
    // TODO: await expect(page.locator('h1').first()).toBeVisible()
    test.fail();
  });

  // TODO 2: Mock response cho API call. Truy cập trang https://jsonplaceholder.typicode.com/posts
  // Chặn request tới '*/posts*', trả về JSON giả: [{ id: 99, title: 'Bài test giả' }]
  // Kiểm tra trang có render text "Bài test giả" KHÔNG? (Thực tế trang này render JSON thô)
  test("TODO2: mock API response trả về JSON giả", async ({ page }) => {
    // TODO: await page.route('**/posts**', async route => {
    //   await route.fulfill({
    //     status: 200,
    //     contentType: 'application/json',
    //     body: JSON.stringify([{ id: 99, title: 'Bài test giả' }])
    //   })
    // })
    await page.goto("https://jsonplaceholder.typicode.com/posts");
    // TODO: await expect(page.locator('body')).toContainText('Bài test giả')
    test.fail();
  });

  // TODO 3: Giả lập lỗi mạng — Mock endpoint trả về status 503
  // Truy cập https://jsonplaceholder.typicode.com/users, chặn request users,
  // trả về status 503. Kiểm tra response status.
  test("TODO3: mock API trả về lỗi 503", async ({ page }) => {
    let responseStatus = 0;
    // TODO: await page.route('**/users**', route => route.fulfill({ status: 503, body: 'Service Unavailable' }))
    // TODO: page.on('response', res => { if (res.url().includes('users')) responseStatus = res.status() })
    await page.goto("https://jsonplaceholder.typicode.com/users");
    // TODO: expect(responseStatus).toBe(503)
    test.fail();
  });

  // TODO 4: Theo dõi (spy) request — không chặn, chỉ ghi lại URL request đã gửi
  // Truy cập https://playwright.dev và kiểm tra đã gửi ít nhất 1 request tới playwright.dev
  test("TODO4: spy on network request", async ({ page }) => {
    const urls: string[] = [];
    // TODO: page.on('request', req => urls.push(req.url()))
    await page.goto("https://playwright.dev");
    // TODO: expect(urls.some(url => url.includes('playwright.dev'))).toBe(true)
    test.fail();
  });
});
