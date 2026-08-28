# 📗 Chặng 1: JavaScript từ đầu

## 📖 Vì sao JavaScript tồn tại? (Lịch sử ngắn gọn)

Năm 1995, hãng **Netscape** cần một ngôn ngữ script nhỏ, chạy được trong trình duyệt để
làm trang web "sống động" hơn (validate form, đổi ảnh khi rê chuột...). Họ thuê
**Brendan Eich** và ông chỉ mất **10 ngày** để viết ra phiên bản đầu tiên, đặt tên là
**Mocha**, sau đổi thành **LiveScript**, rồi cuối cùng là **JavaScript** — một cái tên
mang tính marketing để "ăn theo" độ hot của Java lúc đó (dù hai ngôn ngữ gần như không
liên quan gì nhau).

Vì phát triển gấp rút, JS có không ít điểm kỳ lạ (ví dụ `typeof null === "object"`,
hay `[] + [] === ""`). Nhưng nhờ là ngôn ngữ **duy nhất mọi trình duyệt đều hiểu**, JS
trở thành ngôn ngữ phổ biến nhất thế giới. Để tránh mỗi trình duyệt tự chế một kiểu,
năm 1997 chuẩn **ECMAScript (ES)** ra đời để mọi nơi cùng tuân theo một đặc tả chung.
Các cột mốc quan trọng bạn sẽ gặp lại trong khoá học:

- **ES5 (2009)**: chuẩn hoá nhiều thứ, `"use strict"`.
- **ES6 / ES2015**: bước ngoặt lớn nhất — thêm `let`/`const`, `class`, `arrow function`,
  `Promise`, `module` (`import`/`export`), template string... Đây là JS "hiện đại" mà
  khoá học này dạy.
- **2009 — Node.js** ra đời (Ryan Dahl): đưa JS ra khỏi trình duyệt, chạy được ở server,
  biến JS thành ngôn ngữ full-stack. Đây cũng là lý do bạn có thể chạy các bài học này
  bằng lệnh `node lesson.js` ngay trên máy, không cần mở trình duyệt.

Hiểu điều này giúp bạn không hoang mang khi thấy JS có vẻ "lộn xộn" — nó là một ngôn ngữ
được xây dựng dần qua 30 năm, chứ không phải thiết kế hoàn hảo từ đầu.

## ✅ Chuẩn bị

- Cài [Node.js](https://nodejs.org) (bản LTS).
- Mở terminal tại thư mục `01-javascript` này.

## ▶️ Cách chạy một bài học

Mỗi bài có file `lesson.js` (đề bài, có phần `// TODO` bạn cần điền) và `solution.js`
(đáp án tham khảo). Chạy bằng Node:

```bash
node lessons/02-bien-va-kieu-du-lieu/lesson.js
```

Hoặc dùng script có sẵn trong `package.json` (không cần `npm install` gì cả, JS thuần
không cần thư viện ngoài):

```bash
npm run bai02      # chạy đề bài 02
npm run dapan02     # chạy đáp án bài 02
```

Khi chạy, bạn sẽ thấy console in ra từng dòng ✅ (đúng) hoặc ❌ (sai) cho từng bài tập
nhỏ, và một dòng tổng kết ở cuối. Mục tiêu: sửa file `lesson.js` cho đến khi toàn bộ là ✅.

## 🗺️ Danh sách bài học

| #   | Bài học                                                                              | Bạn sẽ học được gì                                                                |
| --- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| 02  | [Biến và kiểu dữ liệu](./lessons/02-bien-va-kieu-du-lieu/lesson.js)                  | `let`/`const`/`var`, các kiểu dữ liệu nguyên thuỷ, `typeof`                       |
| 03  | [Toán tử và ép kiểu](./lessons/03-toan-tu-va-ep-kieu/lesson.js)                      | Toán tử số học/so sánh/logic, `==` vs `===`, ép kiểu ngầm                         |
| 04  | [Cấu trúc điều kiện](./lessons/04-cau-truc-dieu-kien/lesson.js)                      | `if/else`, `switch`, toán tử ba ngôi                                              |
| 05  | [Vòng lặp](./lessons/05-vong-lap/lesson.js)                                          | `for`, `while`, `for...of`, `for...in`, `break`/`continue`                        |
| 06  | [Hàm và closure](./lessons/06-ham-va-closure/lesson.js)                              | Khai báo hàm, arrow function, scope, closure                                      |
| 07  | [Mảng (Array)](./lessons/07-mang-array/lesson.js)                                    | `map`/`filter`/`reduce`/`find`... — nền tảng để học React sau này                 |
| 08  | [Object và Destructuring](./lessons/08-object-va-destructuring/lesson.js)            | Object, spread `...`, destructuring                                               |
| 09  | [Class và OOP](./lessons/09-class-va-oop/lesson.js)                                  | `class`, `constructor`, kế thừa `extends`                                         |
| 10  | [Bất đồng bộ (Async)](./lessons/10-bat-dong-bo-async/lesson.js)                      | Callback, `Promise`, `async`/`await`                                              |
| 11  | [Module: import/export](./lessons/11-module-import-export/lesson.js)                 | Chia code thành nhiều file, `import`/`export`                                     |
| 12  | [DOM và sự kiện](./lessons/12-dom-va-su-kien/index.html)                             | Thao tác trực tiếp với trang web (không dùng React) + dự án Todo List nhỏ         |
| 13  | [Cơ chế bên trong JS](./lessons/13-co-che-js/lesson.js)                              | Execution context, scope, hoisting, TDZ, `this`, prototype chain                  |
| 14  | [Lập trình hàm & Immutability](./lessons/14-lap-trinh-ham-va-immutability/lesson.js) | Pure function, higher-order function, curry, compose, cập nhật bất biến           |
| 15  | [Event Loop & Concurrency](./lessons/15-event-loop-va-concurrency/lesson.js)         | Microtask/macrotask, Promise combinators, retry, timeout, giới hạn song song      |
| 16  | [Xử lý lỗi & Testing](./lessons/16-xu-ly-loi-va-testing/lesson.js)                   | Custom Error, Result pattern, validation, test double, bất biến lỗi               |
| 17  | [Web APIs hiện đại](./lessons/17-web-api/lesson.js)                                  | URL, Intl, structuredClone, AbortController, EventTarget, storage pattern         |
| 18  | [Dự án Todo nhiều module](./lessons/18-du-an-tong-hop/lesson.js)                     | Repository, service, EventEmitter, fs/promises, dependency injection, `node:test` |

> 💡 Bài 12 có kèm dự án nhỏ [`todo-app/`](./lessons/12-dom-va-su-kien/todo-app/index.html) —
> đây là bài **quan trọng nhất để hiểu vì sao React ra đời**: bạn sẽ tự tay viết một Todo
> List bằng JS thuần thao tác DOM, cảm nhận nó rắc rối/dễ lỗi thế nào khi UI phức tạp lên
> — đó chính xác là bài toán mà React (chặng 3) được sinh ra để giải quyết.

### Bài học có giao diện web (mở bằng trình duyệt)

Bài 12 và dự án `todo-app` không chạy bằng `node` mà mở trực tiếp bằng trình duyệt:

```bash
open lessons/12-dom-va-su-kien/index.html               # macOS
# hoặc mở file này trong trình duyệt/VS Code (Live Server) theo cách bạn quen dùng
```

Học xong chặng này, hãy sang [`../02-typescript/README.md`](../02-typescript/README.md).

## 🧠 Tuyến nâng cao: cách học khác với bài 02–12

Bài 02–12 dạy cú pháp và API thường dùng. Bài 13–18 chuyển sang câu hỏi **"vì sao code này
chạy như vậy?"**:

1. Trước khi chạy, hãy đoán output hoặc trạng thái cuối.
2. Tự làm TODO trong `lesson.js`.
3. Chạy lại bằng `npm run bai13` (hoặc bài tương ứng).
4. Mở `solution.js` chỉ sau khi đã có giả thuyết của riêng bạn.
5. Với bài 15, đọc cả thứ tự log và thời gian chạy; với bài 16, cố tình truyền dữ liệu
   sai để quan sát lỗi; với bài 18, chạy thêm `npm run test:dapan18` để xem test runner
   tích hợp của Node hoạt động như thế nào.

Mục tiêu không chỉ là làm toàn bộ dấu ✅, mà là giải thích được **call stack, scope chain,
microtask queue, reference/value, error boundary và trade-off hiệu năng** bằng lời của bạn.
