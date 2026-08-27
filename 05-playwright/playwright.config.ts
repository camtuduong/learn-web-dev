import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  // Chạy từng test file tuần tự (dễ debug khi học), parallel trong CI
  fullyParallel: false,
  // Số lần thử lại khi test fail (0 khi dev, 2 khi CI)
  retries: 0,
  // Timeout cho mỗi test (30s đủ cho các trang web bình thường)
  timeout: 30_000,
  // Timeout cho expect() assertion
  expect: { timeout: 5_000 },
  use: {
    // Chạy không có giao diện (headless). Đặt thành false để xem trình duyệt
    headless: true,
    // Chụp screenshot khi test FAIL (giúp debug)
    screenshot: "only-on-failure",
    // Ghi lại video khi test FAIL
    video: "retain-on-failure",
    // Viewport mặc định
    viewport: { width: 1280, height: 720 },
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  // Thư mục lưu báo cáo HTML
  reporter: [["html", { open: "never" }], ["list"]],
});
