# 🎭 Chặng 5: Playwright từ đầu (TypeScript)

## 📖 Vì sao Playwright tồn tại?

Khi ứng dụng web ngày càng phức tạp (SPA, nhiều tương tác người dùng, nhiều luồng nghiệp
vụ), **kiểm thử thủ công** (con người tự bấm tay) trở nên không khả thi: chậm, tốn công,
và dễ bỏ sót. **End-to-End Testing (E2E)** ra đời để giải quyết: viết code điều khiển một
trình duyệt thật, mô phỏng hành động của người dùng, rồi kiểm tra kết quả — tự động hoàn toàn.

**Playwright** được **Microsoft** phát triển và phát hành năm **2020**, kế thừa kinh nghiệm
từ Puppeteer (Google). Điểm nổi bật của Playwright:

- Hỗ trợ **3 trình duyệt lớn**: Chromium, Firefox, WebKit — trong cùng 1 codebase.
- **Auto-wait**: tự động đợi phần tử sẵn sàng trước khi tương tác — giảm `waitFor` lặp lại.
- **TypeScript native**: mọi API đều có typing đầy đủ — gợi ý autocomplete hoàn hảo.
- **Locator API**: cách tìm phần tử mới (ổn định hơn CSS/XPath) — ưu tiên tìm theo semantic.

## ✅ Chuẩn bị

```bash
cd 05-playwright
npm install               # cài @playwright/test + typescript
npx playwright install    # tải trình duyệt (lần đầu, cần ~200MB)
```

## ▶️ Cách chạy một bài học

Mỗi bài có 2 file:

- `tests/XX-ten-bai.spec.ts` — đề bài, có `// TODO` cần điền
- `tests/XX-ten-bai.solution.spec.ts` — đáp án tham khảo

```bash
npm run bai01         # chạy đề bài 01 (có thể fail vì TODO chưa làm)
npm run dapan01       # chạy đáp án 01 (phải pass hết)
```

Xem báo cáo HTML đẹp sau khi chạy:

```bash
npm run report
```

### Chạy 1 test cụ thể với tên

```bash
npx playwright test --grep "tiêu đề của test"
```

### Xem trình duyệt (không headless, để debug):

```bash
npx playwright test bai01 --headed
```

## 🗺️ Danh sách bài học

| #   | Bài học                                                 | Kỹ năng học được                                           |
| --- | ------------------------------------------------------- | ---------------------------------------------------------- |
| 01  | [Kết nối cơ bản](./tests/01-ket-noi-co-ban.spec.ts)     | `page.goto()`, `page.title()`, test structure              |
| 02  | [Điều hướng](./tests/02-dieu-huong.spec.ts)             | `page.goBack()`, `page.reload()`, `page.url()`             |
| 03  | [Tìm phần tử (Locator)](./tests/03-tim-phan-tu.spec.ts) | `getByRole`, `getByText`, `getByLabel`, CSS, XPath         |
| 04  | [Tương tác](./tests/04-tuong-tac.spec.ts)               | `click()`, `fill()`, `check()`, `selectOption()`, keyboard |
| 05  | [Kiểm định (Assertions)](./tests/05-kiem-dinh.spec.ts)  | `expect().toBeVisible()`, `toHaveText()`, `toHaveURL()`    |
| 06  | [Form](./tests/06-form.spec.ts)                         | Submit form, upload file, file chooser                     |
| 07  | [Chụp màn hình](./tests/07-chup-man-hinh.spec.ts)       | `page.screenshot()`, `locator.screenshot()`                |
| 08  | [Mô phỏng mạng](./tests/08-mo-phong-mang.spec.ts)       | `page.route()`, mock API response, intercept request       |
| 09  | [Nhiều trang/tab](./tests/09-nhieu-page.spec.ts)        | `context.newPage()`, popup, `waitForNewPage`               |
| 10  | [Dự án: Test TodoMVC](./tests/10-du-an-todo.spec.ts)    | Tổng hợp tất cả: test E2E đầy đủ một TodoMVC app           |

> 💡 Test target chính: `https://demo.playwright.dev/todomvc` — trang TodoMVC chính thức
> của Playwright, ổn định và được thiết kế để viết test.

## Cấu trúc 1 test file

```typescript
import { test, expect } from "@playwright/test";

test.describe("Nhóm các test liên quan", () => {
  // beforeEach: chạy TRƯỚC mỗi test trong nhóm
  test.beforeEach(async ({ page }) => {
    await page.goto("https://example.com");
  });

  test("tên test", async ({ page }) => {
    // Tìm phần tử
    const tieuDe = page.getByRole("heading", { level: 1 });
    // Kiểm định
    await expect(tieuDe).toBeVisible();
    await expect(tieuDe).toHaveText("Example Domain");
  });
});
```

Chú thích quan trọng:

- **`async/await`**: gần như tất cả Playwright API đều là async — LUÔN dùng `await`.
- **`{ page }`**: fixture — Playwright tự tạo page mới, sạch cho mỗi test.
- **Playwright tự đợi**: `await locator.click()` tự đợi phần tử visible + enabled.
