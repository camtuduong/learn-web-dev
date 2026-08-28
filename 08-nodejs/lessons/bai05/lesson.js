// Bài 05+: Dự án API Chat — Tổng hợp toàn bộ kiến thức Node.js
// ============================================================
// 📖 Bài này tái hiện cấu trúc của fastchat-backend với:
//   - Express.js cho routing
//   - JWT cho authentication
//   - In-memory store (thay DB thật để đơn giản)
//   - Controllers/Routes được tổ chức theo module
//
// Chạy: node lessons/bai05/lesson.js
// Sau đó test với curl hoặc Postman
// ============================================================

const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const app = express();
const SECRET = "chat-app-secret";
app.use(express.json());
app.use((req, _r, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ============================================================
// IN-MEMORY STORE (thay Database)
// ============================================================
let userIdCounter = 1,
  convIdCounter = 1,
  msgIdCounter = 1;
const usersStore = [];
const convsStore = [];
const msgsStore = [];

// ============================================================
// MIDDLEWARE
// ============================================================
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Chưa đăng nhập" });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Token không hợp lệ" });
  }
}

// ============================================================
// AUTH ROUTES
// ============================================================
app.post("/api/auth/register", async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ error: "Thiếu thông tin" });
  if (usersStore.find((u) => u.email === email))
    return res.status(400).json({ error: "Email đã đăng ký" });
  const user = {
    id: userIdCounter++,
    username,
    email,
    password_hash: await bcrypt.hash(password, 10),
    avatar: null,
    is_online: false,
  };
  usersStore.push(user);
  res.status(201).json({ id: user.id, username, email });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = usersStore.find((u) => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.password_hash)))
    return res.status(401).json({ error: "Email hoặc mật khẩu sai" });
  const token = jwt.sign({ id: user.id, username: user.username }, SECRET, {
    expiresIn: "7d",
  });
  res.json({
    token,
    user: { id: user.id, username: user.username, email: user.email },
  });
});

// ============================================================
// USER ROUTES
// ============================================================
app.get("/api/users", auth, (_q, res) => {
  res.json(
    usersStore.map(({ id, username, email, is_online }) => ({
      id,
      username,
      email,
      is_online,
    })),
  );
});

// ============================================================
// CONVERSATION ROUTES
// ============================================================
app.get("/api/conversations", auth, (req, res) => {
  const myConvs = convsStore.filter((c) =>
    c.participant_ids.includes(req.user.id),
  );
  res.json(myConvs);
});

app.post("/api/conversations", auth, (req, res) => {
  const { partner_id } = req.body;
  const partner = usersStore.find((u) => u.id === Number(partner_id));
  if (!partner)
    return res.status(404).json({ error: "Không tìm thấy người dùng" });
  // Kiểm tra conversation đã tồn tại chưa
  const existing = convsStore.find(
    (c) =>
      c.participant_ids.includes(req.user.id) &&
      c.participant_ids.includes(Number(partner_id)),
  );
  if (existing) return res.json(existing);
  const conv = {
    id: convIdCounter++,
    participant_ids: [req.user.id, Number(partner_id)],
    last_message: null,
    created_at: new Date().toISOString(),
  };
  convsStore.push(conv);
  res.status(201).json(conv);
});

// ============================================================
// MESSAGE ROUTES
// ============================================================
app.get("/api/conversations/:id/messages", auth, (req, res) => {
  const conv = convsStore.find((c) => c.id === Number(req.params.id));
  if (!conv)
    return res.status(404).json({ error: "Cuộc trò chuyện không tồn tại" });
  if (!conv.participant_ids.includes(req.user.id))
    return res.status(403).json({ error: "Không có quyền" });
  const messages = msgsStore.filter(
    (m) => m.conversation_id === Number(req.params.id),
  );
  res.json(messages);
});

app.post("/api/conversations/:id/messages", auth, (req, res) => {
  const { content } = req.body;
  if (!content?.trim())
    return res.status(400).json({ error: "Nội dung không được rỗng" });
  const conv = convsStore.find((c) => c.id === Number(req.params.id));
  if (!conv)
    return res.status(404).json({ error: "Cuộc trò chuyện không tồn tại" });
  if (!conv.participant_ids.includes(req.user.id))
    return res.status(403).json({ error: "Không có quyền" });
  const msg = {
    id: msgIdCounter++,
    conversation_id: Number(req.params.id),
    sender_id: req.user.id,
    sender_username: req.user.username,
    content: content.trim(),
    created_at: new Date().toISOString(),
  };
  msgsStore.push(msg);
  conv.last_message = msg;
  res.status(201).json(msg);
});

// ============================================================
// TODO: Bài tập mở rộng (tự làm)
// ============================================================
// TODO 1: Thêm route PATCH /api/users/me/profile — cập nhật avatar, username

// TODO 2: Thêm route DELETE /api/messages/:id — chỉ người gửi mới xoá được

// TODO 3: Thêm tính năng tìm kiếm: GET /api/users?search=ten
//         Lọc users có username chứa query string `search`

// TODO 4: Thêm pagination cho messages:
//         GET /api/conversations/:id/messages?page=1&limit=20

// ============================================================
app.use((_e, _q, res, _n) => res.status(500).json({ error: "Lỗi server" }));

app.listen(3003, () => {
  console.log("🚀 Chat API: http://localhost:3003");
  console.log("\nTest flow:");
  console.log(
    '1. POST /api/auth/register  {"username":"An","email":"an@x.com","password":"123"}',
  );
  console.log(
    '2. POST /api/auth/login     {"email":"an@x.com","password":"123"}',
  );
  console.log("3. GET  /api/users          (với Bearer token)");
  console.log('4. POST /api/conversations  {"partner_id":2}');
  console.log('5. POST /api/conversations/1/messages  {"content":"Hello!"}');
});
