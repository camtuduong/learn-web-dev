// Bài 04: JWT Authentication
// ------------------------------------------------------------
// 📖 JWT (JSON Web Token) — Xác thực không trạng thái:
//   Thay vì lưu session trên server (tốn bộ nhớ, khó scale),
//   JWT mã hoá thông tin người dùng thành 1 chuỗi token:
//   <header>.<payload>.<signature>
//   Server ký token bằng SECRET_KEY. Mỗi request, client gửi kèm
//   token → server verify chữ ký → biết ngay ai đang request.
//   Không cần DB call để kiểm tra session!
//
// Chạy: node lessons/bai04/lesson.js
// ============================================================

const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const SECRET_KEY = "hoc-nodejs-super-secret-key-khong-commit-len-git";
const app = express();
app.use(express.json());

// Giả lập database users (thực tế phải là PostgreSQL/MongoDB)
const users = [
  { id: 1, username: "an_admin", password_hash: null, role: "admin" },
  { id: 2, username: "binh_user", password_hash: null, role: "user" },
];

// Hash password khi khởi động
(async () => {
  users[0].password_hash = await bcrypt.hash("password123", 10);
  users[1].password_hash = await bcrypt.hash("mypassword", 10);
  console.log("✅ Password đã hash xong");
})();

// ---- Middleware xác thực JWT ----
function xacThucJWT(req, res, next) {
  const authHeader = req.headers.authorization;
  // Token gửi trong header: "Authorization: Bearer <token>"
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Thiếu token xác thực" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(token, SECRET_KEY);
    req.user = payload; // gắn thông tin user vào request
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token không hợp lệ hoặc hết hạn" });
  }
}

// ---- Routes ----
// POST /api/auth/login — đăng nhập, trả về JWT
app.post("/api/auth/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: "Thiếu username/password" });

  const user = users.find((u) => u.username === username);
  if (!user)
    return res.status(401).json({ error: "Tên đăng nhập không tồn tại" });

  const khopMat = await bcrypt.compare(password, user.password_hash);
  if (!khopMat) return res.status(401).json({ error: "Mật khẩu sai" });

  // Tạo JWT với payload { id, username, role }
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    SECRET_KEY,
    { expiresIn: "24h" }, // token hết hạn sau 24 giờ
  );

  res.json({
    token,
    user: { id: user.id, username: user.username, role: user.role },
  });
});

// GET /api/profile — yêu cầu đăng nhập
app.get("/api/profile", xacThucJWT, (req, res) => {
  res.json({ message: "Hồ sơ của bạn", user: req.user });
});

// ---- Bài tập ----

// TODO 1: Viết route POST /api/auth/register:
//   - Kiểm tra username đã tồn tại chưa
//   - Hash password với bcrypt.hash(password, 10)
//   - Thêm user mới vào mảng users
//   - Trả về { message: 'Đăng ký thành công', id: newUser.id }

// TODO 2: Viết middleware `chiBietAdmin` — kiểm tra req.user.role === 'admin'
//   Nếu không: 403 { error: 'Chỉ admin mới có quyền' }
//   Áp dụng cho route GET /api/admin/users — trả về danh sách users (không có password_hash)

// TODO 3: Viết route POST /api/auth/refresh-token:
//   Nhận token cũ, verify (cho phép expired token), tạo token mới và trả về

app.listen(3002, () => {
  console.log("🚀 http://localhost:3002");
  console.log("Test đăng nhập:");
  console.log(
    '  curl -X POST -H "Content-Type: application/json" -d \'{"username":"an_admin","password":"password123"}\' http://localhost:3002/api/auth/login',
  );
  console.log(
    '  curl -H "Authorization: Bearer <TOKEN>" http://localhost:3002/api/profile',
  );
});
