# ⚛️ Chặng 3: React từ đầu

## 📖 Vì sao React tồn tại? (Lịch sử ngắn gọn)

Trước React, cách chủ đạo để xây dựng giao diện web là **jQuery** (ra đời 2006) cùng với
**thao tác DOM trực tiếp** — bạn đã trải nghiệm điều này ở bài 12 của chặng 1 (Todo List
bằng JS thuần). Khi app còn nhỏ, cách đó ổn. Khi app lớn (nhiều trạng thái, nhiều thành
phần tương tác với nhau), code rất khó quản lý: tự tay đồng bộ "trạng thái dữ liệu" với
"giao diện hiển thị", và khi nhiều nơi cùng dùng một dữ liệu, code bị rải rắc.

Năm 2011, **Facebook** gặp đúng vấn đề này khi xây dựng phần comment/notification.
**Jordan Walke** tạo ra React; năm **2013** nó được mã nguồn mở với triết lý:

> **"Thay vì nói máy tính PHẢI LÀM GÌ để cập nhật giao diện (imperative), hãy MÔ TẢ
> giao diện TRÔNG NHƯ THẾ NÀO ứng với state hiện tại (declarative) — React lo phần còn lại."**

Năm **2018**, React thêm **Hooks** (`useState`, `useEffect`...) cho phép quản lý state
và vòng đời component ngay trong function component — đây là React "hiện đại" mà khoá
học này dạy.

## ✅ Chuẩn bị

```bash
cd 03-react
npm install
npm run dev     # mở http://localhost:5173
```

Ứng dụng sẽ hiện ra 1 trang với sidebar các bài học. Mỗi bài là 1 folder trong
`src/lessons/`, mỗi folder có **`Bai.tsx`** (đề bài, bạn điền TODO) và
**`BaiSolution.tsx`** (đáp án — xem khi cần gợi ý). Chọn bài từ sidebar để xem.

## 🗺️ Danh sách bài học

| # | Bài học | Bạn sẽ học được gì |
|---|---|---|
| 02 | JSX | Cú pháp JSX, biểu thức {}, fragment |
| 03 | Component & Props | Tạo component tái sử dụng, truyền props |
| 04 | State & sự kiện | `useState`, xử lý sự kiện onClick/onChange |
| 05 | Render động | Danh sách với `.map()`, conditional rendering |
| 06 | Form | Form controlled, xử lý submit |
| 07 | useEffect | Tác dụng phụ: fetch API, tương tác document title |
| 08 | useRef | Truy cập DOM trực tiếp, lưu giá trị không re-render |
| 09 | useMemo & useCallback | Tối ưu hiệu năng, memoization |
| 10 | Context | Chia sẻ state qua nhiều tầng component không cần prop drilling |
| 11 | Custom Hook | Tách logic có state vào hook tái sử dụng |
| 12 | React + TypeScript | Props có kiểu, generic component, event types |
| 13 | Dự án Todo (TSX) | Kết hợp tất cả: Todo List hoàn chỉnh React+TS |

> 💡 Bài 13 là bài **"payoff"** — bạn xây lại đúng Todo List bài JS 12 (chặng 1) nhưng
> bằng React + TypeScript. So sánh 2 file để thấy React đơn giản hoá "đồng bộ state-UI"
> như thế nào — và tại sao hầu hết frontend hiện đại dùng React (hoặc Vue/Angular) thay
> vì thao tác DOM tay.
