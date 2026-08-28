// ============================================================
// Bài 01: Module hệ thống — fs, path, os, process
// ------------------------------------------------------------
// 📖 Node.js cung cấp các built-in module (không cần npm install):
//   - `fs` (file system): đọc/ghi/xoá file và thư mục
//   - `path`: xử lý đường dẫn file cross-platform
//   - `os`: thông tin hệ điều hành
//   - `process`: thông tin và kiểm soát process Node.js đang chạy
//   - `crypto`: mã hoá, tạo hash
//
// Chạy: node lessons/bai01/lesson.js
// ============================================================

const fs = require("fs");
const path = require("path");
const os = require("os");

// ---- 1. path module ----
// path.join: ghép các phần đường dẫn (tự dùng / hay \ phù hợp OS)
const duongDanTuyetDoi = path.join(__dirname, "test.txt");
console.log("Đường dẫn tuyệt đối:", duongDanTuyetDoi);
console.log("Thư mục cha:", path.dirname(duongDanTuyetDoi));
console.log("Tên file:", path.basename(duongDanTuyetDoi));
console.log("Đuôi file:", path.extname(duongDanTuyetDoi));

// ---- 2. fs module ----
// Ghi file
fs.writeFileSync(duongDanTuyetDoi, "Nội dung ban đầu\n");
console.log("\n✅ Đã ghi file:", duongDanTuyetDoi);

// Đọc file (đồng bộ — block event loop, chỉ dùng khi khởi động app)
const noiDung = fs.readFileSync(duongDanTuyetDoi, "utf-8");
console.log("Nội dung đọc được:", noiDung.trim());

// Append file
fs.appendFileSync(duongDanTuyetDoi, "Dòng thêm vào\n");

// Async fs: không block event loop (dùng trong server)
fs.readFile(duongDanTuyetDoi, "utf-8", (err, data) => {
  if (err) {
    console.error("Lỗi đọc file:", err);
    return;
  }
  console.log("Async đọc file:\n" + data);
  fs.unlinkSync(duongDanTuyetDoi); // xoá file tạm
});

// fs.promises — async/await (cách hiện đại nhất)
async function docFileAsync() {
  const tmp = path.join(__dirname, "tmp.json");
  await fs.promises.writeFile(
    tmp,
    JSON.stringify({ version: 1, ok: true }, null, 2),
  );
  const content = await fs.promises.readFile(tmp, "utf-8");
  console.log("fs.promises:", content);
  await fs.promises.unlink(tmp);
}

// ---- 3. os module ----
console.log("\n--- OS Info ---");
console.log("Platform:", os.platform()); // darwin, linux, win32
console.log("CPU cores:", os.cpus().length); // số nhân CPU
console.log("Total RAM:", (os.totalmem() / 1024 ** 3).toFixed(2), "GB");
console.log("Free RAM:", (os.freemem() / 1024 ** 3).toFixed(2), "GB");
console.log("Home dir:", os.homedir());

// ---- 4. process module ----
console.log("\n--- Process Info ---");
console.log("Node.js version:", process.version);
console.log("PID:", process.pid);
console.log("Thư mục hiện tại:", process.cwd());
console.log(
  "Memory usage (MB):",
  Math.round(process.memoryUsage().heapUsed / 1024 ** 2),
);

// ---- Bài tập ----

// TODO 1: Đọc file package.json của project (../../../package.json là package.json gốc)
// parse JSON và in ra name + version của project

// TODO 2: Tạo thư mục 'temp_dir' trong __dirname bằng fs.mkdirSync()
// (dùng { recursive: true } để không lỗi nếu đã tồn tại)
// Tạo 3 file trong đó: bai01.txt, bai02.txt, bai03.txt với nội dung tuỳ ý
// Dùng fs.readdirSync() để liệt kê file trong thư mục
// Xoá thư mục bằng fs.rmdirSync(dir, { recursive: true })

// TODO 3: Viết async function `docGhiFile(src, dest)` dùng fs.promises:
// đọc nội dung từ file src, ghi vào file dest với nội dung VIẾT HOA

// TODO 4: Dùng process.argv để đọc tham số command line:
// node lesson.js hello world
// process.argv = ['node', 'lesson.js', 'hello', 'world']
// In ra TẤT CẢ tham số truyền vào (từ index 2 trở đi)

docFileAsync().catch(console.error);
