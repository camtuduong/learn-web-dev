-- ĐÁP ÁN — Bài 08: Transaction và ACID
\i lessons/setup_chung.sql

CREATE TEMP TABLE tai_khoan (
    id SERIAL PRIMARY KEY, ten VARCHAR(50),
    so_du DECIMAL(14,2) NOT NULL DEFAULT 0 CHECK (so_du >= 0)
);
INSERT INTO tai_khoan (ten, so_du) VALUES ('An', 1000), ('Bình', 500);

BEGIN;
    UPDATE tai_khoan SET so_du = so_du - 300 WHERE ten = 'An';
    UPDATE tai_khoan SET so_du = so_du + 300 WHERE ten = 'Bình';
COMMIT;
SELECT * FROM tai_khoan;

-- TODO 1: Transaction đặt hàng
BEGIN;
    INSERT INTO don_hang (id_nguoi, trang_thai)
    VALUES (3, 'cho_xu_ly')
    RETURNING id;  -- lấy id vừa tạo

    -- Giả sử id mới là 7 (thực tế cần dùng variable hoặc RETURNING)
    -- Trong psql có thể dùng \gset hoặc subquery
    INSERT INTO don_hang_chi_tiet (id_don_hang, id_san_pham, so_luong, don_gia)
    VALUES
        ((SELECT MAX(id) FROM don_hang), 5, 1, 6500000),
        ((SELECT MAX(id) FROM don_hang), 6, 2, 150000);

    UPDATE san_pham SET so_luong = so_luong - 1 WHERE id = 5;
    UPDATE san_pham SET so_luong = so_luong - 2 WHERE id = 6;
COMMIT;

SELECT id, ten, so_luong FROM san_pham WHERE id IN (5,6);

-- TODO 2: Transaction thất bại
BEGIN;
    UPDATE san_pham SET so_luong = so_luong - 9999 WHERE id = 1; -- fail!
ROLLBACK;
SELECT id, ten, so_luong FROM san_pham WHERE id = 1; -- unchanged

-- TODO 3: Isolation levels comment
/*
  READ UNCOMMITTED : đọc được "dirty read" (dữ liệu chưa commit của T khác) — PostgreSQL không hỗ trợ
  READ COMMITTED   : chỉ đọc dữ liệu đã commit — DEFAULT của PostgreSQL, an toàn nhất để dùng
  REPEATABLE READ  : trong cùng 1 transaction, đọc cùng 1 hàng nhiều lần luôn ra kết quả giống nhau
  SERIALIZABLE     : cao nhất — transaction chạy như thể tuần tự, ngăn phantom read
*/
BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
    SELECT COUNT(*) FROM san_pham; -- Sẽ thấy cùng số lượng kể cả khi transaction khác thêm hàng
ROLLBACK;
