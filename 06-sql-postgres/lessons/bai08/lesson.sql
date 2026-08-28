-- ============================================================
-- Bài 08: Transaction và ACID
-- ------------------------------------------------------------
-- 📖 ACID — Đặc tính quan trọng nhất của relational database:
--
--   A — Atomicity (Nguyên tử tính):
--       Một transaction là "tất cả hoặc không gì cả". Nếu bước
--       cuối thất bại, TẤT CẢ các bước trước đó bị hoàn tác.
--       Ví dụ: chuyển tiền 500k từ A sang B — bắt buộc phải thành
--       công CẢ HAI: trừ A và cộng B. Không có trạng thái "A bị
--       trừ nhưng B chưa được cộng".
--
--   C — Consistency (Nhất quán):
--       Database luôn chuyển từ trạng thái hợp lệ này sang trạng
--       thái hợp lệ khác. Các ràng buộc (CHECK, FOREIGN KEY, UNIQUE)
--       luôn được duy trì.
--
--   I — Isolation (Cô lập):
--       Các transaction đồng thời không ảnh hưởng lẫn nhau. T1
--       không thấy dữ liệu "nửa chừng" của T2.
--
--   D — Durability (Bền vững):
--       Một transaction đã COMMIT thì không bao giờ mất dữ liệu,
--       kể cả máy chủ bị tắt đột ngột (PostgreSQL dùng WAL log).
-- ============================================================
\i lessons/setup_chung.sql

-- ---- Ví dụ đã viết sẵn: chuyển tiền ----

-- Thêm bảng tài khoản để demo
CREATE TEMP TABLE tai_khoan (
    id      SERIAL PRIMARY KEY,
    ten     VARCHAR(50),
    so_du   DECIMAL(14,2) NOT NULL DEFAULT 0 CHECK (so_du >= 0)
);
INSERT INTO tai_khoan (ten, so_du) VALUES ('An', 1000), ('Bình', 500);

-- Transaction thành công
BEGIN;
    UPDATE tai_khoan SET so_du = so_du - 300 WHERE ten = 'An';
    UPDATE tai_khoan SET so_du = so_du + 300 WHERE ten = 'Bình';
COMMIT;

SELECT * FROM tai_khoan;  -- An=700, Bình=800

-- Transaction thất bại và ROLLBACK
BEGIN;
    UPDATE tai_khoan SET so_du = so_du - 999 WHERE ten = 'An'; -- An còn 700, - 999 = -299 (vi phạm CHECK!)
    -- PostgreSQL sẽ đặt transaction vào trạng thái lỗi ngay đây
    UPDATE tai_khoan SET so_du = so_du + 999 WHERE ten = 'Bình';
ROLLBACK;  -- Hoàn tác cả transaction

SELECT * FROM tai_khoan;  -- Không thay đổi: An=700, Bình=800

-- SAVEPOINT: điểm lưu tạm trong transaction
BEGIN;
    UPDATE tai_khoan SET so_du = so_du - 100 WHERE ten = 'An';
    SAVEPOINT sp1;
    UPDATE tai_khoan SET so_du = so_du - 200 WHERE ten = 'An';  -- Bước này sẽ rollback
    ROLLBACK TO sp1;        -- Quay lại savepoint, chỉ giữ bước đầu
    UPDATE tai_khoan SET so_du = so_du + 100 WHERE ten = 'Bình';
COMMIT;

SELECT * FROM tai_khoan;  -- An=600, Bình=900

-- ---- Bài tập ----

-- TODO 1: Viết một transaction đặt hàng:
-- 1. Thêm 1 đơn hàng mới cho người dùng id=3
-- 2. Thêm 2 chi tiết đơn hàng (2 sản phẩm)
-- 3. Giảm so_luong tương ứng của 2 sản phẩm
-- 4. COMMIT
-- (Thực hiện toàn bộ trong 1 transaction BEGIN...COMMIT)


-- TODO 2: Demo transaction thất bại — Thử đặt hàng sản phẩm với
-- số lượng NHIỀU HƠN tồn kho (vi phạm CHECK so_luong >= 0).
-- Bọc trong BEGIN...ROLLBACK và kiểm tra tồn kho không bị thay đổi.


-- TODO 3: Giải thích (bằng comment SQL) về Isolation Levels:
-- READ UNCOMMITTED, READ COMMITTED (default PostgreSQL), REPEATABLE READ, SERIALIZABLE
-- Thử đặt isolation level: BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
