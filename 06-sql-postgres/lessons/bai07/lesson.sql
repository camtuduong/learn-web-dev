-- ============================================================
-- Bài 07: Index và Hiệu suất Query
-- ------------------------------------------------------------
-- 📖 QUAN TRỌNG — Index là gì và tại sao cần?
--
--   Khi bảng có triệu triệu hàng và bạn chạy:
--   SELECT * FROM nguoi_dung WHERE email = 'x@y.com'
--   PostgreSQL phải đọc TẤT CẢ hàng (Sequential Scan) để tìm — CHẬM!
--
--   Index là cấu trúc dữ liệu phụ (thường là B-tree) lưu thứ tự
--   của một cột kèm con trỏ đến hàng gốc. Tương tự mục lục sách:
--   thay vì đọc từng trang, bạn tra mục lục → tìm đúng trang.
--
--   Đánh đổi:
--   ✅ Index tăng tốc SELECT / WHERE / JOIN
--   ❌ Index làm chậm INSERT / UPDATE / DELETE (phải cập nhật index)
--   ❌ Index tốn thêm disk space
--   => Chỉ đánh index cột thường dùng trong WHERE/JOIN/ORDER BY!
--
-- EXPLAIN ANALYZE: lệnh "phân tích" query của PostgreSQL — cho biết
--   cost (ước tính), actual time (thực tế), rows scanned, và CÁC
--   loại scan được dùng (Seq Scan, Index Scan, Hash Join...)
-- ============================================================
\i lessons/setup_chung.sql

-- Tạo thêm nhiều dữ liệu để thấy sự khác biệt hiệu suất
INSERT INTO nguoi_dung (ho_ten, email, tuoi, thanh_pho)
SELECT
    'Người dùng ' || i,
    'user' || i || '@test.com',
    18 + (i % 50),
    CASE (i % 4) WHEN 0 THEN 'HCM' WHEN 1 THEN 'Hà Nội' WHEN 2 THEN 'Đà Nẵng' ELSE 'Cần Thơ' END
FROM generate_series(1, 10000) AS gs(i);

-- ---- Ví dụ EXPLAIN ANALYZE ----

-- Xem kế hoạch thực thi TRƯỚC khi có index (Seq Scan)
EXPLAIN ANALYZE
SELECT * FROM nguoi_dung WHERE email = 'user500@test.com';

-- Tạo index trên cột email
CREATE INDEX IF NOT EXISTS idx_nguoi_dung_email ON nguoi_dung(email);

-- Xem kế hoạch AFTER tạo index (Index Scan — nhanh hơn nhiều)
EXPLAIN ANALYZE
SELECT * FROM nguoi_dung WHERE email = 'user500@test.com';

-- ---- Bài tập ----

-- TODO 1: Chạy EXPLAIN ANALYZE cho query sau TRƯỚC và SAU khi tạo index:
--   SELECT * FROM nguoi_dung WHERE thanh_pho = 'HCM'
-- Tạo index: CREATE INDEX idx_nguoi_dung_thanhpho ON nguoi_dung(thanh_pho)
-- So sánh "actual time" trong 2 kết quả


-- TODO 2: Tạo composite index (index nhiều cột) cho query:
--   SELECT * FROM don_hang WHERE id_nguoi = 1 AND trang_thai = 'hoan_thanh'
-- Composite index: CREATE INDEX idx_don_hang_nguoi_tt ON don_hang(id_nguoi, trang_thai)
-- Chạy EXPLAIN ANALYZE trước và sau


-- TODO 3: Tạo UNIQUE INDEX (đảm bảo không có giá trị trùng):
--   Thử INSERT 2 người dùng cùng email — PostgreSQL sẽ từ chối (unique violation)
-- (Thực ra email đã có UNIQUE constraint từ bài 01, nhưng nếu không có thì dùng:)
-- CREATE UNIQUE INDEX idx_unique_email ON nguoi_dung(email)


-- TODO 4: Xem tất cả index của một bảng bằng câu SQL sau:
SELECT
    indexname,
    indexdef
FROM pg_indexes
WHERE tablename = 'nguoi_dung';


-- TODO 5: DROP INDEX để xoá index không cần thiết
-- DROP INDEX IF EXISTS idx_ten_index
-- Câu hỏi tư duy: Có nên đánh index cho cột `vai_tro` (chỉ có 3 giá trị) không? Tại sao?
-- (Gợi ý: Cardinality thấp = index kém hiệu quả, PostgreSQL có thể bỏ qua index)
