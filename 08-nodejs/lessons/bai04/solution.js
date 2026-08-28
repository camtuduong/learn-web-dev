// ĐÁP ÁN — Bài 04: JWT Authentication
const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const SECRET_KEY = "hoc-nodejs-super-secret-key";
const app = express();
app.use(express.json());

let idCounter = 3;
const users = [];

(async () => {
  users.push(
    {
      id: 1,
      username: "an_admin",
      password_hash: await bcrypt.hash("password123", 10),
      role: "admin",
    },
    {
      id: 2,
      username: "binh_user",
      password_hash: await bcrypt.hash("mypassword", 10),
      role: "user",
    },
  );
  console.log("✅ Passwords hashed");
})();

function xacThucJWT(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer "))
    return res.status(401).json({ error: "Thiếu token" });
  try {
    req.user = jwt.verify(auth.split(" ")[1], SECRET_KEY);
    next();
  } catch {
    res.status(401).json({ error: "Token không hợp lệ" });
  }
}

function chiBietAdmin(req, res, next) {
  if (req.user?.role !== "admin")
    return res.status(403).json({ error: "Chỉ admin mới có quyền" });
  next();
}

app.post("/api/auth/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);
  if (!user) return res.status(401).json({ error: "Không tìm thấy user" });
  if (!(await bcrypt.compare(password, user.password_hash)))
    return res.status(401).json({ error: "Sai mật khẩu" });
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    SECRET_KEY,
    { expiresIn: "24h" },
  );
  res.json({
    token,
    user: { id: user.id, username: user.username, role: user.role },
  });
});

app.get("/api/profile", xacThucJWT, (req, res) => res.json({ user: req.user }));

// TODO 1
app.post("/api/auth/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: "Thiếu thông tin" });
  if (users.find((u) => u.username === username))
    return res.status(400).json({ error: "Username đã tồn tại" });
  const newUser = {
    id: idCounter++,
    username,
    password_hash: await bcrypt.hash(password, 10),
    role: "user",
  };
  users.push(newUser);
  res.status(201).json({ message: "Đăng ký thành công", id: newUser.id });
});

// TODO 2
app.get("/api/admin/users", xacThucJWT, chiBietAdmin, (_q, res) => {
  res.json(users.map(({ id, username, role }) => ({ id, username, role })));
});

// TODO 3
app.post("/api/auth/refresh-token", (req, res) => {
  const { token } = req.body;
  try {
    const payload = jwt.verify(token, SECRET_KEY, { ignoreExpiration: true });
    const newToken = jwt.sign(
      { id: payload.id, username: payload.username, role: payload.role },
      SECRET_KEY,
      { expiresIn: "24h" },
    );
    res.json({ token: newToken });
  } catch {
    res.status(401).json({ error: "Token không hợp lệ" });
  }
});

app.listen(3002, () => console.log("🚀 http://localhost:3002"));
