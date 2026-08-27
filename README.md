# 🚀 Lộ trình tự học Web Dev: JavaScript → TypeScript → React

Đây là một khoá học "tự tay code" dành cho người mới bắt đầu, đi từ **con số 0**.
Không chỉ dạy cú pháp, mỗi phần đều giải thích **vì sao nó tồn tại** (bối cảnh lịch sử,
vấn đề nó giải quyết) trước khi đi vào thực hành, để bạn hiểu bản chất thay vì học vẹt.

## Triết lý của khoá học

1. **Hiểu vì sao trước khi học cách làm** — mỗi chương đều có phần lịch sử/lý do ra đời.
2. **Học đến đâu, gõ code đến đó** — không có lesson nào chỉ đọc suông, luôn có bài tập.
3. **Tự chấm điểm ngay lập tức** — mỗi bài có bộ kiểm tra (`check`/`summary`) chạy trong
   console, báo ✅/❌ ngay, không cần chờ ai chấm bài.
4. **Từ thấp lên cao, không đốt cháy giai đoạn** — JS thuần → TypeScript → React, đúng
   như cách công nghệ này đã phát triển ngoài đời thật.

## Lộ trình 5 chặng

| Chặng | Thư mục                             | Nội dung                                                       | Điều kiện                        |
| ----- | ----------------------------------- | -------------------------------------------------------------- | -------------------------------- |
| 1️⃣    | [`01-javascript/`](./01-javascript) | JavaScript thuần từ biến, kiểu dữ liệu đến async, module, DOM | Chỉ cần Node.js                  |
| 2️⃣    | [`02-typescript/`](./02-typescript) | TypeScript: thêm "lớp áo giáp" kiểu dữ liệu cho JS            | Xong chặng 1                     |
| 3️⃣    | [`03-react/`](./03-react)           | React: xây giao diện người dùng bằng component                 | Xong chặng 1                     |
| 4️⃣    | [`04-java/`](./04-java)             | Java: OOP từ biến đến Stream/Lambda — 13 bài                   | Cần cài Java 21 (xem README)     |
| 5️⃣    | [`05-playwright/`](./05-playwright) | Playwright (TS): kiểm thử E2E tự động trình duyệt — 10 bài    | Chỉ cần Node.js                  |

> Chặng 4 (Java) và 5 (Playwright) **độc lập** — có thể học song song với bất kỳ chặng nào.

Mỗi chặng đều có `README.md` riêng nói rõ lịch sử hình thành + danh sách bài học.

## Cần cài gì trước khi bắt đầu?

- **Node.js** (khuyến nghị bản LTS mới nhất): [nodejs.org](https://nodejs.org) — dùng để
  chạy code JS/TS ngoài trình duyệt và để chạy dự án React (Vite).
- Một trình soạn thảo code, ví dụ VS Code (bạn đang dùng rồi 🎉).
- Kiểm tra đã cài Node chưa bằng terminal:
  ```bash
  node -v
  npm -v
  ```

## Cách học mỗi bài (áp dụng cho toàn bộ khoá)

1. Mở file `lesson.js` (hoặc `lesson.ts`, `Bai.jsx`...) của bài đó.
2. Đọc phần lý thuyết + ví dụ ở đầu file (comment tiếng Việt).
3. Làm các phần đánh dấu `// TODO` — đây là bài tập, code chưa hoàn chỉnh, bạn phải điền vào.
4. Chạy file để tự chấm điểm (lệnh cụ thể ghi trong README của từng chặng).
5. Nếu bí, mở file `solution.js` cùng thư mục để xem đáp án tham khảo — nhưng hãy tự thử
   trước khi xem đáp án, đó là cách học nhanh nhất.

## Cấu trúc thư mục

```
learn-web-dev/
├── 01-javascript/       # Chặng 1: JS thuần
│   ├── helpers/check.js #   bộ công cụ tự chấm điểm
│   └── lessons/02.../   #   mỗi bài 1 thư mục: lesson.js + solution.js
├── 02-typescript/       # Chặng 2: TypeScript
│   ├── helpers/check.ts
│   └── lessons/02.../
└── 03-react/            # Chặng 3: React (dự án Vite thật)
    └── src/lessons/02.../
```

Bắt đầu ngay: mở [`01-javascript/README.md`](./01-javascript/README.md) 👉
