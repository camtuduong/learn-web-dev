// Bài 03: Express.js — Web Framework phổ biến nhất cho Node.js
// ------------------------------------------------------------
// 📖 Vì sao Express?
//   HTTP server thuần (bài 02) yêu cầu bạn tự routing, parse body,
//   xử lý lỗi... Express là framework xử lý tất cả boilerplate đó.
//   Nó được release năm 2010 và hiện là framework Node.js phổ biến
//   nhất (200+ triệu lượt download/tuần). fastchat-backend cũng
//   dùng Express (xem package.json của nó)!
//
// Chạy: node lessons/bai03/lesson.js
// Test: curl http://localhost:3001
// ============================================================

const express = require("express");
const app = express();

// ---- Middleware ----
// Middleware = hàm chạy TRƯỚC route handler, nhận (req, res, next)
// next() = chuyển sang middleware/handler tiếp theo

app.use(express.json()); // parse JSON body tự động (thay vì req.on('data') thủ công)
app.use(express.urlencoded({ extended: true })); // parse form data

// Middleware log tất cả request
app.use((req, _res, next) => {
  console.log(
    `[${new Date().toISOString().substring(11, 19)}] ${req.method} ${req.url}`,
  );
  next(); // QUAN TRỌNG: phải gọi next() hoặc response sẽ bị treo!
});

// ---- Routes ----
// app.get/post/put/delete/patch — theo HTTP method

app.get("/", (req, res) => {
  res.json({ message: "Express server đang chạy!", version: "1.0" });
});

// Route parameters: :id = segment bất kỳ trong URL
app.get("/api/users/:id", (req, res) => {
  const { id } = req.params; // lấy từ URL: /api/users/123
  const { format } = req.query; // lấy từ query string: ?format=json
  res.json({ id: Number(id), format: format || "default" });
});

// ---- Bài tập ----

// TODO 1: Tạo mảng in-memory `dsSanPham` với 3 sản phẩm ban đầu
// Rồi viết các routes:
//   GET  /api/san-pham          — trả về toàn bộ mảng
//   GET  /api/san-pham/:id      — tìm theo id, 404 nếu không có
//   POST /api/san-pham          — thêm sản phẩm mới (body: { ten, gia, so_luong })
//   PUT  /api/san-pham/:id      — cập nhật sản phẩm
//   DELETE /api/san-pham/:id    — xoá sản phẩm

// TODO 2: Viết middleware `kTraQuyenAdmin` — kiểm tra header 'x-admin-key' = 'secret123'
// Nếu sai: trả về 401 { error: 'Không có quyền' }
// Nếu đúng: next()
// Áp dụng cho route DELETE /api/san-pham/:id

// TODO 3: Viết global error handler (4 tham số: err, req, res, next)
// app.use((err, req, res, next) => { ... })
// Trả về { error: err.message, status: err.status || 500 }

// ---- Error Handler (mẫu) ----
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ error: err.message || "Lỗi server" });
});

app.listen(3001, () => {
  console.log("🚀 Express server tại http://localhost:3001");
  console.log("Test:");
  console.log("  curl http://localhost:3001/api/users/42?format=json");
  console.log(
    '  curl -X POST -H "Content-Type: application/json" -d \'{"ten":"iPhone"}\' http://localhost:3001/api/san-pham',
  );
});
