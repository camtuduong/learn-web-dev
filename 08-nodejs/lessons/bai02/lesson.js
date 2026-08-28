// Bài 02: HTTP Server thuần + Bài 03: Events & Streams
// Chạy: node lessons/bai02/lesson.js
// Test: curl http://localhost:3000   (Ctrl+C để dừng)

const http = require("http");

// ==================== BÀI 02: HTTP SERVER THUẦN ====================

// http.createServer(): tạo server, callback nhận (req, res) cho MỖI request
const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  // ---- Routing thủ công ----
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Chào mừng đến Node.js HTTP Server!");
  } else if (req.method === "GET" && req.url === "/api/info") {
    // Trả về JSON
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        node_version: process.version,
        platform: process.platform,
        message: "Node.js server đang chạy!",
      }),
    );
  } else if (req.method === "POST" && req.url === "/api/echo") {
    // Đọc request body (stream)
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ received: data, timestamp: new Date() }));
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "JSON không hợp lệ" }));
      }
    });
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Không tìm thấy endpoint" }));
  }
});

server.listen(3000, () => {
  console.log("🚀 Server đang chạy tại http://localhost:3000");
  console.log("Test với:");
  console.log("  curl http://localhost:3000");
  console.log("  curl http://localhost:3000/api/info");
  console.log(
    '  curl -X POST -H "Content-Type: application/json" -d \'{"msg":"hello"}\' http://localhost:3000/api/echo',
  );
  console.log("Nhấn Ctrl+C để dừng\n");
});

// ==================== BÀI 03: EVENTS & STREAMS ====================

const { EventEmitter } = require("events");
const { Readable, Transform } = require("stream");

// ---- EventEmitter ----
// Giống addEventListener trong trình duyệt, nhưng cho Node.js objects
// Đây là nền tảng của TOÀN BỘ Node.js — http.Server, fs.ReadStream... đều kế thừa EventEmitter

class GioHang extends EventEmitter {
  constructor() {
    super();
    this.items = [];
  }

  themSanPham(sp) {
    this.items.push(sp);
    this.emit("them_hang", sp); // phát sự kiện
    if (this.items.length >= 3) {
      this.emit("gio_day", this.items); // phát sự kiện khác khi đầy
    }
  }
}

const gio = new GioHang();
// Đăng ký listener (giống addEventListener)
gio.on("them_hang", (sp) => console.log(`🛒 Đã thêm: ${sp.ten}`));
gio.on("gio_day", (items) =>
  console.log(`⚠️ Giỏ đầy: ${items.length} sản phẩm`),
);

gio.themSanPham({ ten: "iPhone", gia: 28000000 });
gio.themSanPham({ ten: "MacBook", gia: 35000000 });
gio.themSanPham({ ten: "AirPods", gia: 6500000 });

// ---- Bài tập ----

// TODO 1: Thêm route GET /api/time trả về JSON { time: new Date().toISOString() }

// TODO 2: Thêm route GET /api/users trả về mảng users giả:
// [{ id: 1, name: 'An' }, { id: 2, name: 'Bình' }]

// TODO 3: Viết class `Logger extends EventEmitter` với method:
//   log(level, message): emit sự kiện 'log' với { level, message, timestamp }
// Đăng ký listener in ra: "[2024-01-01 12:00:00] INFO: message"

// TODO 4: Tìm hiểu và ghi comment giải thích: Tại sao đây là HTTP/1.1?
// Và Streams trong bài này (req.on('data')) là loại stream gì?
