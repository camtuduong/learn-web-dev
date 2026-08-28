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

## Lộ trình 8 chặng

| Chặng | Thư mục                                 | Nội dung                                                      | Điều kiện         |
| ----- | --------------------------------------- | ------------------------------------------------------------- | ----------------- |
| 1️⃣    | [`01-javascript/`](./01-javascript)     | JavaScript: nền tảng → DOM → runtime → async nâng cao → dự án | Chỉ cần Node.js   |
| 2️⃣    | [`02-typescript/`](./02-typescript)     | TypeScript: cơ bản → type system nâng cao → typed chat domain | Xong chặng 1      |
| 3️⃣    | [`03-react/`](./03-react)               | React: cơ bản → render model → concurrency → chat dashboard   | Xong chặng 1      |
| 4️⃣    | [`04-java/`](./04-java)                 | Java: biến → OOP → collections → Stream/Lambda (13 bài)       | Cài Java 21       |
| 5️⃣    | [`05-playwright/`](./05-playwright)     | Playwright TS: E2E test, locators, mocking, capstone (10 bài) | Chỉ cần Node.js   |
| 6️⃣    | [`06-sql-postgres/`](./06-sql-postgres) | SQL & PostgreSQL: CREATE TABLE → JOIN → index → transaction   | Cài PostgreSQL 16 |
| 7️⃣    | [`07-mongodb/`](./07-mongodb)           | MongoDB: document model → aggregation → Mongoose → chat app   | Chỉ cần Node.js   |
| 8️⃣    | [`08-nodejs/`](./08-nodejs)             | Node.js + Express: fs/http → REST API → JWT → API chat        | Chỉ cần Node.js   |

> **Lộ trình gợi ý**: 1 → 2 → 3 (Frontend) → 8 → 6 → 7 (Backend) → 4 (Java) → 5 (Testing)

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
│   └── lessons/02...18/  #   bài cơ bản, nâng cao và dự án nhiều module
├── 02-typescript/       # Chặng 2: TypeScript
│   ├── helpers/check.ts
│   └── lessons/02.../
└── 03-react/            # Chặng 3: React (dự án Vite thật)
    └── src/lessons/02.../
```

Bắt đầu ngay: mở [`01-javascript/README.md`](./01-javascript/README.md) 👉
