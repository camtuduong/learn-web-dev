# 📘 Chặng 2: TypeScript từ đầu

## 📖 Vì sao TypeScript tồn tại? (Lịch sử ngắn gọn)

Sau khi hoàn thành chặng 1, bạn đã thấy JS "kiểu động" (dynamic typing) linh hoạt nhưng
cũng dễ gây bug: một biến `nguoiDung` có thể đột nhiên là `undefined` ở một chỗ xa xôi
trong code, và bạn chỉ phát hiện ra khi... chương trình sập lúc đang chạy (runtime).

Năm 2012, đội ngũ **Microsoft**, dẫn đầu bởi **Anders Hejlsberg** (cha đẻ của Turbo
Pascal, Delphi, và C#), giới thiệu **TypeScript**. Lúc đó Microsoft đang xây dựng các
ứng dụng web quy mô lớn (như Office Online, Azure portal) bằng JS thuần và gặp rất nhiều
khó khăn khi code lớn dần — rất khó biết một hàm nhận vào cái gì, trả về cái gì, IDE cũng
không gợi ý được chính xác. TypeScript ra đời để giải quyết đúng vấn đề đó:

- **TypeScript = JavaScript + Kiểu dữ liệu tĩnh (static typing)**. Bạn khai báo rõ một
  biến/hàm nhận và trả về kiểu gì, rồi trình biên dịch TypeScript sẽ **kiểm tra lỗi kiểu
  dữ liệu NGAY LÚC VIẾT CODE** (compile time), thay vì để chương trình tự sập lúc chạy.
- TypeScript là một **superset** của JavaScript: mọi file `.js` hợp lệ đều là `.ts` hợp
  lệ. Bạn không cần học lại từ đầu — chỉ cần "thêm áo giáp kiểu dữ liệu" cho kiến thức JS
  đã có.
- Trình duyệt và Node.js **không hiểu được `.ts` trực tiếp** — TypeScript cần được
  "biên dịch" (compile/transpile) thành JavaScript thuần trước khi chạy. Điều này khoá
  học sẽ dùng công cụ `tsx` để làm việc này ngầm, giúp bạn chạy thẳng file `.ts` như thể
  chạy `.js` vậy.
- TypeScript nhanh chóng được cộng đồng đón nhận rộng rãi vì các framework lớn (Angular
  từ v2, sau này rất nhiều dự án React/Vue) đều khuyến khích dùng để code an toàn hơn khi
  dự án lớn dần, nhiều người cùng làm.

## ✅ Chuẩn bị

Chặng này có cài thêm gói (khác với chặng 1 JS thuần không cần cài gì):

```bash
cd 02-typescript
npm install
```

Gói `typescript` là trình biên dịch chính thức, gói `tsx` cho phép chạy trực tiếp file
`.ts` bằng một lệnh, không cần tự build ra `.js` trước.

## ▶️ Cách chạy một bài học

```bash
npx tsx lessons/02-kieu-co-ban/lesson.ts
```

Hoặc dùng script có sẵn:

```bash
npm run bai02        # chạy đề bài 02
npm run dapan02       # chạy đáp án bài 02
```

### Kiểm tra kiểu dữ liệu (không chạy code, chỉ soi lỗi type)

Đây là điểm khác biệt lớn nhất so với JS: bạn có thể kiểm tra lỗi TRƯỚC khi chạy!

```bash
npm run typecheck
```

Lệnh này chạy `tsc --noEmit` — nghĩa là "biên dịch thử để tìm lỗi, nhưng không xuất ra
file nào cả". Hãy chạy lệnh này thường xuyên trong lúc học để quen với việc đọc lỗi kiểu
dữ liệu do TypeScript báo.

## 🗺️ Danh sách bài học

| #   | Bài học                                                                              | Bạn sẽ học được gì                                              |
| --- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| 02  | [Kiểu cơ bản](./lessons/02-kieu-co-ban/lesson.ts)                                    | Khai báo kiểu cho biến, `any` vs `unknown`, type inference      |
| 03  | [Interface và Type Alias](./lessons/03-interface-va-type-alias/lesson.ts)            | Định nghĩa "hình dạng" của object, `interface` vs `type`        |
| 04  | [Hàm (Function)](./lessons/04-ham/lesson.ts)                                         | Kiểu tham số/giá trị trả về, tham số tuỳ chọn, function type    |
| 05  | [Mảng, Tuple, Enum](./lessons/05-mang-tuple-enum/lesson.ts)                          | Mảng có kiểu, tuple (mảng có cấu trúc cố định), enum            |
| 06  | [Class trong TS](./lessons/06-class/lesson.ts)                                       | `public`/`private`/`protected`, `readonly`, `implements`        |
| 07  | [Generic](./lessons/07-generic/lesson.ts)                                            | Viết code dùng lại được cho NHIỀU kiểu dữ liệu khác nhau        |
| 08  | [Union và Intersection](./lessons/08-union-intersection/lesson.ts)                   | Kiểu `A \| B`, `A & B`, thu hẹp kiểu (narrowing)                |
| 09  | [Utility Types](./lessons/09-utility-types/lesson.ts)                                | `Partial`, `Pick`, `Omit`, `Record`, `Readonly` có sẵn          |
| 10  | [Dự án thực hành](./lessons/10-du-an-thuc-hanh/lesson.ts)                            | Kết hợp toàn bộ kiến thức: quản lý danh sách công việc có kiểu  |
| 11  | [Type Guard & Validation](./lessons/11-type-guards-va-validation/lesson.ts)          | `unknown`, type predicate, assertion function, runtime boundary |
| 12  | [keyof, Mapped & Conditional](./lessons/12-keyof-mapped-conditional/lesson.ts)       | `keyof`, indexed access, `infer`, mapped/template literal types |
| 13  | [Async & API Typing](./lessons/13-async-api-typing/lesson.ts)                        | `Result<T,E>`, generic fetcher, `Awaited`, `ReturnType`         |
| 14  | [Advanced Generic & infer](./lessons/14-advanced-generic-va-infer/lesson.ts)         | `KeysOfType`, conditional types, immutable generic utilities    |
| 15  | [Branded & satisfies](./lessons/15-branded-template-literal-va-satisfies/lesson.ts)  | Brand ID, exhaustive config, template literal, `satisfies`      |
| 16  | [Typed Event Bus & Repository](./lessons/16-typed-event-bus-va-repository/lesson.ts) | Event map, generic CRUD, unsubscribe, dependency contract       |
| 17  | [Typed Chat Domain](./lessons/17-chat-domain-capstone/lesson.ts)                     | Reducer state machine, branded ID, Result, exhaustive action    |

Học xong chặng này, hãy sang [`../03-react/README.md`](../03-react/README.md) — từ bài
React 12 trở đi, bạn sẽ dùng lại TypeScript để viết component React an toàn hơn (`.tsx`).

## 🧠 Tuyến chuyên sâu: cách học

Ở bài 11 trở đi, luôn tách hai câu hỏi:

- **Compile time**: compiler có chứng minh được kiểu này an toàn không?
- **Runtime**: dữ liệu thật từ network/user có thực sự đúng như contract không?

Hãy tập thói quen bắt đầu từ `unknown`, kiểm tra ở boundary, dùng discriminated union cho
các trạng thái hợp lệ, và để compiler báo lỗi khi bạn thêm một variant nhưng quên xử lý.
Không dùng `as` để che lỗi nếu chưa có kiểm tra runtime tương ứng.
