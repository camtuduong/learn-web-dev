# 🟢 Chặng 8: Node.js từ cơ bản đến backend thực tế

## 📖 Node.js ra đời vì sao? (Lịch sử chuyên sâu)

Năm **2009**, **Ryan Dahl** nhận thấy Apache HTTP Server (web server phổ biến nhất lúc đó)
xử lý mỗi request bằng 1 thread riêng — tốn RAM, chậm khi nhiều request đồng thời (đặc biệt
là các I/O operations như đọc file, query DB).

Ryan lấy **V8** (JavaScript engine của Google Chrome) và bọc nó bằng **libuv** (thư viện C
xử lý I/O bất đồng bộ, event-driven) để tạo ra **Node.js** — cho phép JavaScript chạy ngoài
trình duyệt. Anh demo tại JSConf 2009 với ví dụ server xử lý 1000 request đồng thời chỉ
dùng 1 process.

### Event Loop — Trái tim của Node.js

Node.js chạy trên **1 thread duy nhất** nhưng xử lý I/O bất đồng bộ qua **Event Loop**:

```
┌──────────────────────────────┐
│        JavaScript Code       │
│   (chạy synchronously,       │
│    single thread)             │
└──────────────┬───────────────┘
               │ gặp I/O operation
               ▼
┌──────────────────────────────┐
│   libuv (C library)          │
│   Giao việc cho OS/Thread Pool│
│   (đọc file, network, DB...) │
└──────────────┬───────────────┘
               │ I/O xong → callback
               ▼
┌──────────────────────────────┐
│        Callback Queue        │ ← Event Loop kiểm tra liên tục
│   (macrotask, microtask)     │
└──────────────────────────────┘
```

Điều này có nghĩa: khi Node.js đọc file hoặc gọi DB, nó **không đứng đợi** — nó để
libuv lo việc đó ở background, và tiếp tục xử lý các request khác. Khi I/O xong, callback
được đẩy vào queue và Event Loop sẽ chạy.

Kết quả: Node.js rất hiệu quả với **I/O-heavy workload** (web server, API server) dù chỉ
có 1 thread. Nhược điểm: không tốt với **CPU-heavy** task (xử lý ảnh, mã hoá, ML) — những
tác vụ này sẽ **block event loop**, làm chậm TẤT CẢ request!

### Tại sao JavaScript cho backend?

- **Full-stack JS**: cùng ngôn ngữ frontend và backend, share types và validation logic.
- **npm**: hệ sinh thái gói lớn nhất thế giới (2 triệu+ packages).
- **Async-first**: JS được thiết kế bất đồng bộ từ đầu — phù hợp với mô hình Event Loop.
- **JSON native**: data từ API thường là JSON — JS xử lý JSON không cần parse/serialize.

## ✅ Chuẩn bị

Chỉ cần Node.js (đã có từ chặng 1):

```bash
node --version  # phải >= 18
npm --version
```

## ▶️ Cách chạy

```bash
cd 08-nodejs
node lessons/bai01/lesson.js    # chạy đề bài
node lessons/bai01/solution.js  # chạy đáp án
```

Với bài Express (bai04+), server sẽ khởi động tại localhost:3000. Test bằng:

```bash
curl http://localhost:3000
# Hoặc mở trình duyệt
```

## 🗺️ Danh sách bài học

| #   | Bài học            | Bạn sẽ học được gì                                  |
| --- | ------------------ | --------------------------------------------------- |
| 01  | Module hệ thống    | `fs`, `path`, `os`, `process`, đọc/ghi file         |
| 02  | HTTP server thuần  | `http.createServer`, routing thủ công, status codes |
| 03  | Events & Streams   | `EventEmitter`, readable/writable streams, pipe     |
| 04  | Express — cơ bản   | Setup, routing `GET/POST/PUT/DELETE`, `req`/`res`   |
| 05  | Middleware         | `express.json()`, custom middleware, error handling |
| 06  | REST API CRUD      | Xây dựng API đầy đủ cho resource "sản phẩm"         |
| 07  | Validation         | `express-validator`, xử lý lỗi chuẩn                |
| 08  | Kết nối Database   | `pg` cho PostgreSQL, mongoose cho MongoDB           |
| 09  | JWT Authentication | `jsonwebtoken`, `bcrypt`, protected routes          |
| 10  | Dự án: API Chat    | API backend đơn giản giống fastchat-backend         |

> 💡 Bài 10 sẽ giúp bạn hiểu tại sao `fastchat-backend` được tổ chức theo
> cấu trúc controllers/routes/models/services — bạn sẽ tự xây một phiên bản đơn giản.
