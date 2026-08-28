// ĐÁP ÁN — Bài 03: Express
const express = require("express");
const app = express();
app.use(express.json());
app.use((req, _r, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => res.json({ message: "Express OK" }));
app.get("/api/users/:id", (req, res) =>
  res.json({
    id: Number(req.params.id),
    format: req.query.format || "default",
  }),
);

// TODO 1: In-memory CRUD
let idCounter = 4;
const dsSanPham = [
  { id: 1, ten: "iPhone 15 Pro", gia: 28000000, so_luong: 50 },
  { id: 2, ten: "MacBook Air M3", gia: 35000000, so_luong: 20 },
  { id: 3, ten: "AirPods Pro", gia: 6500000, so_luong: 100 },
];

app.get("/api/san-pham", (_q, res) => res.json(dsSanPham));
app.get("/api/san-pham/:id", (req, res) => {
  const sp = dsSanPham.find((s) => s.id === Number(req.params.id));
  if (!sp) return res.status(404).json({ error: "Không tìm thấy" });
  res.json(sp);
});
app.post("/api/san-pham", (req, res) => {
  const { ten, gia, so_luong } = req.body;
  if (!ten || !gia)
    return res.status(400).json({ error: "Thiếu ten hoặc gia" });
  const sp = {
    id: idCounter++,
    ten,
    gia: Number(gia),
    so_luong: Number(so_luong) || 0,
  };
  dsSanPham.push(sp);
  res.status(201).json(sp);
});
app.put("/api/san-pham/:id", (req, res) => {
  const idx = dsSanPham.findIndex((s) => s.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Không tìm thấy" });
  dsSanPham[idx] = { ...dsSanPham[idx], ...req.body, id: dsSanPham[idx].id };
  res.json(dsSanPham[idx]);
});

// TODO 2: middleware admin
const kTraQuyenAdmin = (req, res, next) => {
  if (req.headers["x-admin-key"] !== "secret123")
    return res.status(401).json({ error: "Không có quyền" });
  next();
};
app.delete("/api/san-pham/:id", kTraQuyenAdmin, (req, res) => {
  const idx = dsSanPham.findIndex((s) => s.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Không tìm thấy" });
  dsSanPham.splice(idx, 1);
  res.json({ message: "Đã xoá" });
});

// TODO 3: error handler
app.use((err, _q, res, _n) =>
  res.status(err.status || 500).json({ error: err.message }),
);

app.listen(3001, () => console.log("🚀 http://localhost:3001"));
