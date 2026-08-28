// Bài tập thêm: chuyển các kiểm tra của lesson.js sang node:test
// ------------------------------------------------------------
// `node:test` là test runner có sẵn từ Node.js 18+, không cần cài Jest/Vitest.
// Mô hình AAA vẫn giữ nguyên: test() = test case, assert = assertion,
// assert.rejects() = kiểm tra Promise bị reject đúng lỗi.
//
// TODO 3: import test từ "node:test", assert từ "node:assert/strict" và
//         import các module student trong lib/.
// TODO 4: viết ít nhất 2 test:
//   - thêm task rồi assert.equal(task.tieuDe, ...), assert.equal(task.id, 1)
//   - assert.rejects(() => service.them("  "), { message: "Tiêu đề không được rỗng" })
// TODO 5: thêm test bảo đảm `service.tatCa()` trả bản sao, mutation bên ngoài
//         không làm đổi state bên trong.
//
// Gợi ý lệnh: node --test lessons/18-du-an-tong-hop/node-test.js
