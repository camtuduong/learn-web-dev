// ĐÁP ÁN — Bài 01: Module hệ thống
const fs = require("fs");
const path = require("path");
const os = require("os");

// Demo cơ bản
const duongDan = path.join(__dirname, "test.txt");
fs.writeFileSync(duongDan, "hello\n");
console.log("Ghi file OK");
fs.unlinkSync(duongDan);

// TODO 1
try {
  const pkg = JSON.parse(
    fs.readFileSync(path.join(__dirname, "../../../package.json"), "utf-8"),
  );
  console.log("TODO1 package.json:", pkg.name, pkg.version);
} catch {
  console.log("TODO1: không tìm thấy package.json gốc — bỏ qua");
}

// TODO 2
const tempDir = path.join(__dirname, "temp_dir");
fs.mkdirSync(tempDir, { recursive: true });
for (let i = 1; i <= 3; i++) {
  fs.writeFileSync(path.join(tempDir, `bai0${i}.txt`), `Nội dung bài ${i}`);
}
const files = fs.readdirSync(tempDir);
console.log("TODO2 files:", files);
fs.rmSync(tempDir, { recursive: true });
console.log("TODO2 xoá thư mục OK");

// TODO 3
async function docGhiFile(src, dest) {
  const content = await fs.promises.readFile(src, "utf-8");
  await fs.promises.writeFile(dest, content.toUpperCase());
}
async function runTodo3() {
  const src = path.join(__dirname, "src.txt");
  const dest = path.join(__dirname, "dest.txt");
  await fs.promises.writeFile(src, "hello world nodejs");
  await docGhiFile(src, dest);
  console.log("TODO3 dest:", await fs.promises.readFile(dest, "utf-8"));
  await fs.promises.unlink(src);
  await fs.promises.unlink(dest);
}

// TODO 4
const args = process.argv.slice(2);
console.log("TODO4 args:", args.length ? args : "(không có tham số)");

runTodo3().catch(console.error);
