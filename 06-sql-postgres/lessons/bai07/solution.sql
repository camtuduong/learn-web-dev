-- ĐÁP ÁN — Bài 07: Index và Hiệu suất
\i lessons/setup_chung.sql

INSERT INTO nguoi_dung (ho_ten, email, tuoi, thanh_pho)
SELECT 'Người dùng ' || i, 'user' || i || '@test.com', 18 + (i%50),
       CASE (i%4) WHEN 0 THEN 'HCM' WHEN 1 THEN 'Hà Nội' WHEN 2 THEN 'Đà Nẵng' ELSE 'Cần Thơ' END
FROM generate_series(1, 10000) AS gs(i);

-- Trước index
EXPLAIN ANALYZE SELECT * FROM nguoi_dung WHERE thanh_pho = 'HCM';

-- Tạo index
CREATE INDEX idx_nguoi_dung_thanhpho ON nguoi_dung(thanh_pho);

-- Sau index
EXPLAIN ANALYZE SELECT * FROM nguoi_dung WHERE thanh_pho = 'HCM';

-- TODO 2: Composite index
EXPLAIN ANALYZE SELECT * FROM don_hang WHERE id_nguoi = 1 AND trang_thai = 'hoan_thanh';
CREATE INDEX idx_don_hang_nguoi_tt ON don_hang(id_nguoi, trang_thai);
EXPLAIN ANALYZE SELECT * FROM don_hang WHERE id_nguoi = 1 AND trang_thai = 'hoan_thanh';

-- TODO 3: Unique test
SELECT 'Email đã có UNIQUE CONSTRAINT từ bài 01' AS ghi_chu;

-- TODO 4: Xem tất cả index
SELECT indexname, indexdef FROM pg_indexes WHERE tablename = 'nguoi_dung';

-- TODO 5: Câu trả lời tư duy
SELECT 'vai_tro có cardinality thấp (3 giá trị), PostgreSQL sẽ ưu tiên Seq Scan khi > ~5% bảng' AS answer;
